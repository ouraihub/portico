const std = @import("std");
const builtin = @import("builtin");

var flag: std.atomic.Value(bool) = .init(false);

fn onSignal(_: c_int) callconv(.c) void {
    flag.store(true, .release);
}

/// Windows: 声明 SetConsoleCtrlHandler（std 未绑定）
const win = struct {
    const HANDLER_ROUTINE = *const fn (ctrl_type: u32) callconv(.winapi) i32;
    const CTRL_C_EVENT: u32 = 0;
    const CTRL_BREAK_EVENT: u32 = 1;
    extern "kernel32" fn SetConsoleCtrlHandler(
        handler: ?HANDLER_ROUTINE,
        add: i32,
    ) callconv(.winapi) i32;

    fn handler(ctrl_type: u32) callconv(.winapi) i32 {
        switch (ctrl_type) {
            CTRL_C_EVENT, CTRL_BREAK_EVENT => {
                flag.store(true, .release);
                return 1; // handled
            },
            else => return 0,
        }
    }

    fn install() !void {
        if (SetConsoleCtrlHandler(handler, 1) == 0) return error.SignalHandlerFailed;
    }
};

fn install() !void {
    if (builtin.os.tag == .windows) return win.install();

    var act: std.posix.Sigaction = .{
        .handler = .{ .handler = onSignal },
        .mask = std.posix.sigemptyset(),
        .flags = 0,
    };
    std.posix.sigaction(std.posix.SIG.INT, &act, null);
    std.posix.sigaction(std.posix.SIG.TERM, &act, null);
}

test "signal installer compiles and flag starts false" {
    try install();
    try std.testing.expect(!flag.load(.acquire));
}
