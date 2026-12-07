const std = @import("std");

pub const ServerCfg = struct {
    port: u16 = 8080,
    host: []const u8 = "127.0.0.1",
    max_connections: u32 = 512,
};

pub const LimitsCfg = struct {
    body_bytes: u32 = 2 * 1024 * 1024,
    header_bytes: u32 = 16 * 1024,
};

pub const AppCfg = struct {
    server: ServerCfg = .{},
    limits: LimitsCfg = .{},
    log_level: []const u8 = "info",
};

fn loadFromZon(comptime T: type, gpa: std.mem.Allocator, arena: std.mem.Allocator, source: [:0]const u8) !T {
    var diag: std.zon.parse.Diagnostics = undefined;
    return std.zon.parse.fromSlice(T, .{
        .gpa = gpa,
        .arena = arena,
        .source = source,
        .diagnostics = &diag,
    });
}

test "zon overrides only what it declares" {
    var arena: std.heap.ArenaAllocator = .init(std.testing.allocator);
    defer arena.deinit();

    const cfg = try loadFromZon(AppCfg, std.testing.allocator, arena.allocator(),
        \\.{ .server = .{ .port = 9000 } }
    );
    try std.testing.expectEqual(@as(u16, 9000), cfg.server.port);
    try std.testing.expectEqualStrings("127.0.0.1", cfg.server.host);
    try std.testing.expectEqual(@as(u32, 2 * 1024 * 1024), cfg.limits.body_bytes);
    try std.testing.expectEqualStrings("info", cfg.log_level);
}

test "unknown field is rejected" {
    var arena: std.heap.ArenaAllocator = .init(std.testing.allocator);
    defer arena.deinit();
    try std.testing.expectError(
        error.ParseZon,
        loadFromZon(AppCfg, std.testing.allocator, arena.allocator(),
            \\.{ .server = .{ .prot = 9000 } }
        ),
    );
}

/// 环境变量覆盖：APP_SERVER_PORT -> server.port
/// 用 comptime 块产出字符串字面量，避免运行期拼接。
fn envKeyFor(comptime section: []const u8, comptime field: []const u8) []const u8 {
    return comptime blk: {
        var buf: [64]u8 = undefined;
        var n: usize = 0;
        for ("APP_") |ch| {
            buf[n] = ch;
            n += 1;
        }
        for (section) |ch| {
            buf[n] = std.ascii.toUpper(ch);
            n += 1;
        }
        buf[n] = '_';
        n += 1;
        for (field) |ch| {
            buf[n] = std.ascii.toUpper(ch);
            n += 1;
        }
        const out = buf[0..n].*;
        break :blk &out;
    };
}

test "env key naming" {
    try std.testing.expectEqualStrings("APP_SERVER_PORT", envKeyFor("server", "port"));
}

/// 字段名以敏感后缀结尾时拒绝在配置文件里出现非空值
fn sensitiveFieldName(comptime name: []const u8) bool {
    const suffixes = [_][]const u8{ "secret", "password", "token", "key" };
    inline for (suffixes) |sfx| {
        if (std.mem.endsWith(u8, name, sfx)) return true;
    }
    return false;
}

test "sensitive field detection" {
    try std.testing.expect(sensitiveFieldName("db_password"));
    try std.testing.expect(sensitiveFieldName("api_token"));
    try std.testing.expect(!sensitiveFieldName("port"));
    try std.testing.expect(!sensitiveFieldName("host"));
}
