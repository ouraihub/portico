const std = @import("std");
const config = @import("config");
const testing = std.testing;

const ServerCfg = struct { port: u16 = 8080, host: []const u8 = "127.0.0.1" };
const DbCfg = struct { url: []const u8 = "postgres://local", pool_size: u32 = 10, db_password: []const u8 = "" };
const AppCfg = struct { server: ServerCfg = .{}, db: DbCfg = .{} };

test "defaults when file is absent" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const cfg = try config.loadFromFile(AppCfg, threaded.io(), testing.allocator, testing.allocator, "nonexistent.zon", null);
    try testing.expectEqual(@as(u16, 8080), cfg.server.port);
    try testing.expectEqualStrings("127.0.0.1", cfg.server.host);
    try testing.expectEqual(@as(u32, 10), cfg.db.pool_size);
}

test "environment keys use uppercase sections and fields" {
    try testing.expectEqualStrings("APP_SERVER_PORT", comptime config.envKey("APP_", "server", "port"));
    try testing.expectEqualStrings("APP_DB_POOL_SIZE", comptime config.envKey("APP_", "db", "pool_size"));
    try testing.expectEqualStrings("X_SERVER_HOST", comptime config.envKey("x_", "server", "host"));
}

test "sensitive field detection" {
    try testing.expect(comptime config.isSensitiveField("db_password"));
    try testing.expect(comptime config.isSensitiveField("api_token"));
    try testing.expect(comptime config.isSensitiveField("signing_key"));
    try testing.expect(comptime config.isSensitiveField("client_secret"));
    try testing.expect(!comptime config.isSensitiveField("port"));
    try testing.expect(!comptime config.isSensitiveField("host"));
    try testing.expect(!comptime config.isSensitiveField("pool_size"));
}

test "parseValue supports configured scalar types" {
    try testing.expectEqual(@as(u16, 9000), try config.parseValue(u16, "9000"));
    try testing.expectEqual(@as(f32, 1.5), try config.parseValue(f32, "1.5"));
    try testing.expect(try config.parseValue(bool, "true"));
    try testing.expect(!try config.parseValue(bool, "0"));
    try testing.expectEqualStrings("abc", try config.parseValue([]const u8, "abc"));
}

test "parseValue rejects invalid input" {
    try testing.expectError(error.InvalidValue, config.parseValue(u16, "notanumber"));
    try testing.expectError(error.InvalidValue, config.parseValue(bool, "yes"));
    try testing.expectError(error.InvalidValue, config.parseValue(u8, "999"));
}

test "applyEnv overrides fields and ignores unrelated variables" {
    var environ = std.process.Environ.Map.init(testing.allocator);
    defer environ.deinit();
    try environ.put("APP_SERVER_PORT", "9999");
    try environ.put("APP_DB_POOL_SIZE", "42");
    try environ.put("UNRELATED_VAR", "x");
    var cfg: AppCfg = .{};
    try config.applyEnv(AppCfg, &cfg, environ, "APP_");
    try testing.expectEqual(@as(u16, 9999), cfg.server.port);
    try testing.expectEqual(@as(u32, 42), cfg.db.pool_size);
    try testing.expectEqualStrings("127.0.0.1", cfg.server.host);
}

test "applyArgs overrides fields and ignores non-config flags" {
    var cfg: AppCfg = .{};
    try config.applyArgs(AppCfg, &cfg, &.{ "--help", "--server.port=9000", "--db.pool_size=3", "positional" }, null);
    try testing.expectEqual(@as(u16, 9000), cfg.server.port);
    try testing.expectEqual(@as(u32, 3), cfg.db.pool_size);
    try testing.expectEqualStrings("127.0.0.1", cfg.server.host);
}

test "applyArgs rejects unknown fields and reports the argument" {
    var cfg: AppCfg = .{};
    var diag: config.Diag = .{};
    try testing.expectError(error.InvalidConfig, config.applyArgs(AppCfg, &cfg, &.{"--server.prot=9000"}, &diag));
    try testing.expectEqualStrings("--server.prot=9000", diag.message);
    try testing.expectError(error.InvalidConfig, config.applyArgs(AppCfg, &cfg, &.{"--nope.x=1"}, null));
}

test "applyArgs rejects invalid values" {
    var cfg: AppCfg = .{};
    try testing.expectError(error.InvalidValue, config.applyArgs(AppCfg, &cfg, &.{"--server.port=abc"}, null));
}

test "findSecretInConfig detects non-empty secret only" {
    var cfg: AppCfg = .{};
    try testing.expect(config.findSecretInConfig(AppCfg, cfg) == null);
    cfg.db.db_password = "hunter2";
    try testing.expectEqualStrings("db.db_password", config.findSecretInConfig(AppCfg, cfg).?);
    cfg.db.db_password = "";
    try testing.expect(config.findSecretInConfig(AppCfg, cfg) == null);
}

test "file diagnostics report location for invalid field" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try tmp.dir.writeFile(threaded.io(), .{ .sub_path = "conf.zon", .data = ".{\n    .server = .{},\n    .bad = 1,\n}\n" });
    const path = try tmp.dir.realPathFileAlloc(threaded.io(), "conf.zon", testing.allocator);
    defer testing.allocator.free(path);
    try testing.checkAllAllocationFailures(testing.allocator, invalidConfig, .{ threaded.io(), path });
}

fn invalidConfig(allocator: std.mem.Allocator, io: std.Io, path: []const u8) !void {
    var arena: std.heap.ArenaAllocator = .init(allocator);
    defer arena.deinit();
    // Use a writable, independently owned input so borrowed diagnostics fail deterministically.
    const input = try testing.allocator.dupe(u8, path);
    defer testing.allocator.free(input);
    var diag: config.Diag = .{ .message = "stale diagnostic" };
    if (config.loadFromFile(AppCfg, io, allocator, arena.allocator(), input, &diag)) |_| {
        return error.ExpectedInvalidConfig;
    } else |err| switch (err) {
        error.OutOfMemory => {
            try testing.expectEqual(config.Diag{}, diag);
            return err;
        },
        error.InvalidConfig => {},
        else => return err,
    }
    @memset(input, 'x');
    try testing.expectEqualStrings(path, diag.path);
    try testing.expectEqual(@as(u32, 3), diag.line);
    try testing.expectEqual(@as(u32, 6), diag.column);
    try testing.expect(std.mem.startsWith(u8, diag.message, path));
}
