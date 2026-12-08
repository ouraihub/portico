const std = @import("std");
const portico = @import("portico");

const Payload = struct { message: []const u8 };
const Controller = struct {
    pub const routes = .{portico.get("/ping", ping)};

    fn ping() portico.json(Payload) {
        return .{ .value = .{ .message = "pong" } };
    }
};
const App = portico.App(.{}, portico.collectRoutes(.{}, &.{Controller}));

test "outside application serves JSON through the package module" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(std.testing.allocator, .{}, .{});
    defer app.deinit();
    var res = try app.client.get("/ping");
    defer res.deinit();
    try std.testing.expectEqual(@as(u16, 200), res.status);
    try std.testing.expectEqualStrings("application/json", res.header("content-type").?);
    try std.testing.expectEqualStrings("{\"message\":\"pong\"}", res.body);
}
