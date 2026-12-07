//! config 层测试：验证 resources/application.zon 是 AppConfig 的有效外部配置。
const std = @import("std");
const portico = @import("portico");
const users = @import("users_application");

const testing = std.testing;

test "application.zon loads into AppConfig" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var diag: portico.config.Diag = .{};

    const cfg = try portico.config.loadFromFile(
        users.AppConfig,
        threaded.io(),
        testing.allocator,
        arena.allocator(),
        "resources/application.zon",
        &diag,
    );
    try testing.expectEqual(@as(u16, 8081), cfg.server.port);
    try testing.expectEqual(@as(usize, 16384), cfg.limits.body_bytes);
}
