//! 关闭信号与在途工作协调。
//!
//! 这一层只管两件事：安装信号处理器、把"该关了"这个事实传达出去。
//! 它不知道连接、请求或 HTTP 的存在，因此可以被任何上层复用。
const std = @import("std");
const builtin = @import("builtin");
const Io = std.Io;

pub const Shutdown = struct {
    io: Io,
    /// 信号处理器写入，主循环与连接任务读取。
    flag: std.atomic.Value(bool) = .init(false),
    /// 在途连接或任务数。
    inflight: std.atomic.Value(u32) = .init(0),

    pub fn init(io: Io) Shutdown {
        return .{ .io = io };
    }

    pub fn requested(self: *const Shutdown) bool {
        return self.flag.load(.acquire);
    }

    pub fn request(self: *Shutdown) void {
        self.flag.store(true, .release);
    }

    /// 记一个在途工作单元，返回时需调用 `finish`。
    pub fn begin(self: *Shutdown) void {
        _ = self.inflight.fetchAdd(1, .monotonic);
    }

    pub fn finish(self: *Shutdown) void {
        _ = self.inflight.fetchSub(1, .monotonic);
    }

    pub fn inflightCount(self: *const Shutdown) u32 {
        return self.inflight.load(.acquire);
    }

    /// 轮询等待在途工作归零。超时返回 false。
    pub fn drain(self: *Shutdown, timeout_ms: u32, poll_ms: u32) bool {
        const timeout = Io.Duration.fromMilliseconds(timeout_ms);
        const tick = Io.Duration.fromMilliseconds(poll_ms);
        const start = Io.Clock.Timestamp.now(self.io, .awake);

        while (self.inflightCount() > 0) {
            const elapsed = start.durationTo(Io.Clock.Timestamp.now(self.io, .awake));
            if (elapsed.raw.toNanoseconds() > timeout.toNanoseconds()) return false;
            self.io.sleep(tick, .awake) catch return false;
        }
        return true;
    }

    /// 阻塞直到收到关闭请求，按 `poll_ms` 轮询。
    pub fn waitForRequest(self: *Shutdown, poll_ms: u32) void {
        const tick = Io.Duration.fromMilliseconds(poll_ms);
        while (!self.requested()) {
            self.io.sleep(tick, .awake) catch return;
        }
    }

    /// 安装 SIGINT/SIGTERM（Unix）或 Console Ctrl Handler（Windows）。
    pub fn installSignalHandlers(self: *Shutdown) !void {
        signal_target = self;
        if (builtin.os.tag == .windows) {
            if (win.SetConsoleCtrlHandler(win.handler, 1) == 0) {
                return error.SignalHandlerInstallFailed;
            }
        } else {
            var act: std.posix.Sigaction = .{
                .handler = .{ .handler = posixHandler },
                .mask = std.posix.sigemptyset(),
                .flags = 0,
            };
            std.posix.sigaction(std.posix.SIG.INT, &act, null);
            std.posix.sigaction(std.posix.SIG.TERM, &act, null);
        }
    }
};

/// 信号处理器拿不到任何上下文，只能经全局单例访问。
/// 同一进程只运行一个服务，因此这是安全的。
var signal_target: *Shutdown = undefined;

fn posixHandler(_: c_int) callconv(.c) void {
    signal_target.request();
}

/// Windows 的 SetConsoleCtrlHandler 在 std 中没有绑定，这里自行声明。
const win = if (builtin.os.tag == .windows) struct {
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
                signal_target.request();
                return 1;
            },
            else => return 0,
        }
    }
} else struct {
    const Unused = void;
    fn SetConsoleCtrlHandler(_: ?*const anyopaque, _: i32) i32 {
        return 0;
    }
    fn handler(_: u32) callconv(.winapi) i32 {
        return 0;
    }
};

// ---------------------------------------------------------------------------

test "initially not requested, nothing in flight" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();

    const sh = Shutdown.init(threaded.io());
    try std.testing.expect(!sh.requested());
    try std.testing.expectEqual(@as(u32, 0), sh.inflightCount());
}

test "request flips the flag" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();

    var sh = Shutdown.init(threaded.io());
    sh.request();
    try std.testing.expect(sh.requested());
}

test "begin/finish tracks inflight count" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();

    var sh = Shutdown.init(threaded.io());
    sh.begin();
    sh.begin();
    try std.testing.expectEqual(@as(u32, 2), sh.inflightCount());
    sh.finish();
    try std.testing.expectEqual(@as(u32, 1), sh.inflightCount());
    sh.finish();
    try std.testing.expectEqual(@as(u32, 0), sh.inflightCount());
}

test "drain returns true immediately when idle" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var sh = Shutdown.init(io);
    const start = Io.Clock.Timestamp.now(io, .awake);
    try std.testing.expect(sh.drain(5000, 10));
    const elapsed = start.durationTo(Io.Clock.Timestamp.now(io, .awake));
    try std.testing.expect(elapsed.raw.toMilliseconds() < 200);
}

test "drain times out while work remains" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var sh = Shutdown.init(io);
    sh.begin();
    const start = Io.Clock.Timestamp.now(io, .awake);
    try std.testing.expect(!sh.drain(60, 10));
    const elapsed = start.durationTo(Io.Clock.Timestamp.now(io, .awake));
    // 至少等满超时时间
    try std.testing.expect(elapsed.raw.toMilliseconds() >= 50);
    sh.finish();
}
