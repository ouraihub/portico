const std = @import("std");
const app = @import("app");

pub fn main(init: std.process.Init) !void {
    const port = if (init.environ_map.get("PORTICO_PREVIEW_PORT")) |value|
        try std.fmt.parseInt(u16, value, 10)
    else
        8080;
    var server = try app.App.init(init, .{ .port = port });
    defer server.deinit();
    try server.run();
}
