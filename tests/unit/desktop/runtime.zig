const std = @import("std");
const desktop = @import("portico_desktop");

// No native windows: quitting before startup must never enter the message loop.
test "quit before run is idempotent and cannot restart the runtime" {
    if (!desktop.testing.nativeServices) return error.SkipZigTest;
    var runtime: desktop.Runtime = .{ .proc = undefined, .options = .{ .app_id = "org.portico.test" } };
    runtime.requestQuit();
    runtime.requestQuit();
    try std.testing.expectEqual(desktop.RuntimeState.closing, runtime.state());
    try std.testing.expectError(error.WindowClosed, runtime.createWindow(.{ .label = "late", .title = "Late window" }));
    try std.testing.expectError(error.WindowClosed, runtime.focusWindow(.primary));
    try runtime.closeWindow(.primary);
    try runtime.runStatic("<p>Unreachable</p>");
    runtime.requestQuit();
    try std.testing.expectEqual(desktop.RuntimeState.stopped, runtime.state());
    try std.testing.expectError(error.WindowClosed, runtime.runStatic("<p>Unreachable</p>"));
}
