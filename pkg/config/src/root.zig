//! 配置层：从 ZON 文件、环境变量、命令行合并出用户定义的配置结构体。
//!
//! 依赖方向：config → std。
//!
//! 优先级（低 → 高）：
//!   1. struct 字段默认值
//!   2. `config/application.zon`
//!   3. `config/application-<profile>.zon`
//!   4. 环境变量 `APP_<SECTION>_<FIELD>`
//!   5. 命令行 `--<section>.<field>=<value>`
//!
//! 未知字段默认报错（与 struct 定义不一致时启动失败）。

const std = @import("std");
const Allocator = std.mem.Allocator;

pub const Error = error{
    /// 配置文件语法错误或字段不符合预期。
    InvalidConfig,
    /// 环境变量/命令行值的类型转换失败。
    InvalidValue,
    /// 敏感字段出现在配置文件里（只允许环境变量提供）。
    SecretInFile,
} || Allocator.Error;

/// 加载选项。
pub const LoadOptions = struct {
    /// 配置目录，默认 `config`。
    dir: []const u8 = "config",
    /// profile 名，决定加载 `application-<profile>.zon`。空串表示不加载。
    profile: []const u8 = "",
    /// 环境变量前缀，默认 `APP_`。
    env_prefix: []const u8 = "APP_",
    /// 允许配置文件里出现敏感字段。默认禁止。
    allow_secrets_in_file: bool = false,
};

/// 从文件加载配置。文件不存在时只用默认值，不报错。
///
/// `arena` 用于字符串字段的分配，调用方负责其生命周期。
pub fn loadFromFile(
    comptime T: type,
    io: std.Io,
    gpa: Allocator,
    arena: Allocator,
    path: []const u8,
) Error!T {
    // 0.17.1：文件访问经 `std.Io.Dir`，`std.fs.cwd()` 已移除。
    // `zon.parse` 要求源码是 `[:0]const u8`，因此用带哨兵的读取。
    const source = std.Io.Dir.cwd().readFileAllocOptions(
        io,
        path,
        gpa,
        .limited(1024 * 1024),
        .of(u8),
        0,
    ) catch |err| switch (err) {
        error.FileNotFound => return .{},
        else => return error.InvalidConfig,
    };
    defer gpa.free(source);

    // 0.17.1：Diagnostics 没有默认值，必须显式声明为 undefined
    var diag: std.zon.parse.Diagnostics = undefined;
    return std.zon.parse.fromSlice(T, .{
        .gpa = gpa,
        .arena = arena,
        .source = source,
        .diagnostics = &diag,
    }) catch error.InvalidConfig;
}

/// 把 struct 的字段名转成环境变量名：`server.port` → `APP_SERVER_PORT`。
///
/// 每个 (prefix, section, field) 组合生成一个独立的存储类型，
/// 因此不存在「多个调用共用一块缓冲、互相覆盖」的问题。
pub fn envKey(
    comptime prefix: []const u8,
    comptime section: []const u8,
    comptime field: []const u8,
) []const u8 {
    // 前缀通常已带 `_`（如 "APP_"），避免出现 `APP__SERVER_PORT`
    const sep = if (prefix.len > 0 and prefix[prefix.len - 1] == '_') "" else "_";
    const Key = struct {
        const joined = prefix ++ sep ++ section ++ "_" ++ field;
        const upper = blk: {
            var out: [joined.len]u8 = undefined;
            for (joined, 0..) |c, i| out[i] = std.ascii.toUpper(c);
            break :blk out;
        };
        const Storage = struct {
            var bytes: [upper.len]u8 = upper;
        };
    };
    return &Key.Storage.bytes;
}

/// 敏感字段名判定：以 secret / password / token / key 结尾。
pub fn isSensitiveField(comptime name: []const u8) bool {
    comptime {
        const suffixes = [_][]const u8{ "secret", "password", "token", "key" };
        for (suffixes) |s| {
            if (std.mem.endsWith(u8, name, s)) return true;
        }
        return false;
    }
}

/// 环境变量覆盖：遍历 `T` 的字段，逐个尝试从 environ 读取。
pub fn applyEnv(
    comptime T: type,
    config: *T,
    environ: std.process.Environ.Map,
    comptime prefix: []const u8,
) Error!void {
    const info = @typeInfo(T);
    if (info != .@"struct") @compileError("config type must be a struct");
    inline for (info.@"struct".field_names, 0..) |section_name, si| {
        const Section = info.@"struct".field_types[si];
        const section_info = @typeInfo(Section);
        if (section_info != .@"struct") continue;

        inline for (section_info.@"struct".field_names, 0..) |field_name, fi| {
            const key = envKey(prefix, section_name, field_name);
            if (environ.get(key)) |raw| {
                const FT = section_info.@"struct".field_types[fi];
                @field(@field(config.*, section_name), field_name) =
                    try parseValue(FT, raw);
            }
        }
    }
}

/// 把字符串按目标类型解析。环境变量与命令行共用。
pub fn parseValue(comptime T: type, raw: []const u8) Error!T {
    return switch (@typeInfo(T)) {
        .int => std.fmt.parseInt(T, raw, 10) catch error.InvalidValue,
        .float => std.fmt.parseFloat(T, raw) catch error.InvalidValue,
        .bool => blk: {
            if (std.mem.eql(u8, raw, "true") or std.mem.eql(u8, raw, "1")) break :blk true;
            if (std.mem.eql(u8, raw, "false") or std.mem.eql(u8, raw, "0")) break :blk false;
            break :blk error.InvalidValue;
        },
        .@"enum" => std.meta.stringToEnum(T, raw) orelse error.InvalidValue,
        .pointer => |p| blk: {
            if (p.size != .slice or p.child != u8) {
                @compileError("config field type not supported: " ++ @typeName(T));
            }
            break :blk raw;
        },
        else => @compileError("config field type not supported: " ++ @typeName(T)),
    };
}

// ---------------------------------------------------------------------------

const testing = std.testing;

const ServerCfg = struct {
    port: u16 = 8080,
    host: []const u8 = "127.0.0.1",
};

const DbCfg = struct {
    url: []const u8 = "postgres://local",
    pool_size: u32 = 10,
    db_password: []const u8 = "",
};

const AppCfg = struct {
    server: ServerCfg = .{},
    db: DbCfg = .{},
};

test "defaults when file is absent" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    const cfg = try loadFromFile(AppCfg, threaded.io(), testing.allocator, testing.allocator, "nonexistent.zon");
    try testing.expectEqual(@as(u16, 8080), cfg.server.port);
    try testing.expectEqualStrings("127.0.0.1", cfg.server.host);
    try testing.expectEqual(@as(u32, 10), cfg.db.pool_size);
}

test "env key naming" {
    try testing.expectEqualStrings("APP_SERVER_PORT", comptime envKey("APP_", "server", "port"));
    try testing.expectEqualStrings("APP_DB_POOL_SIZE", comptime envKey("APP_", "db", "pool_size"));
    try testing.expectEqualStrings("X_SERVER_HOST", comptime envKey("x_", "server", "host"));
}

test "sensitive field detection" {
    try testing.expect(comptime isSensitiveField("db_password"));
    try testing.expect(comptime isSensitiveField("api_token"));
    try testing.expect(comptime isSensitiveField("signing_key"));
    try testing.expect(comptime isSensitiveField("client_secret"));
    try testing.expect(!comptime isSensitiveField("port"));
    try testing.expect(!comptime isSensitiveField("host"));
    try testing.expect(!comptime isSensitiveField("pool_size"));
}

test "parseValue for each supported type" {
    try testing.expectEqual(@as(u16, 9000), try parseValue(u16, "9000"));
    try testing.expectEqual(@as(f32, 1.5), try parseValue(f32, "1.5"));
    try testing.expect(try parseValue(bool, "true"));
    try testing.expect(!try parseValue(bool, "0"));
    try testing.expectEqualStrings("abc", try parseValue([]const u8, "abc"));
}

test "parseValue rejects bad input" {
    try testing.expectError(error.InvalidValue, parseValue(u16, "notanumber"));
    try testing.expectError(error.InvalidValue, parseValue(bool, "yes"));
    try testing.expectError(error.InvalidValue, parseValue(u8, "999"));
}

test "applyEnv overrides fields" {
    var environ = std.process.Environ.Map.init(testing.allocator);
    defer environ.deinit();
    try environ.put("APP_SERVER_PORT", "9999");
    try environ.put("APP_DB_POOL_SIZE", "42");

    var cfg: AppCfg = .{};
    try applyEnv(AppCfg, &cfg, environ, "APP_");
    try testing.expectEqual(@as(u16, 9999), cfg.server.port);
    try testing.expectEqual(@as(u32, 42), cfg.db.pool_size);
    // 未设置的字段保持默认
    try testing.expectEqualStrings("127.0.0.1", cfg.server.host);
}

test "applyEnv ignores unrelated variables" {
    var environ = std.process.Environ.Map.init(testing.allocator);
    defer environ.deinit();
    try environ.put("UNRELATED_VAR", "x");

    var cfg: AppCfg = .{};
    try applyEnv(AppCfg, &cfg, environ, "APP_");
    try testing.expectEqual(@as(u16, 8080), cfg.server.port);
}
