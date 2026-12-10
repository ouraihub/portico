// expect-error: unknown_permission
const desktop = @import("portico_desktop");

pub fn main() void {
    _ = desktop.bridge.register(&.{.{ "window.close", .{ .command = .window_close, .permission = .unknown_permission } }});
}
