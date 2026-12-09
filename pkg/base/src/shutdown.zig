//! 关闭信号与在途工作协调。
//!
//! 这一层只管两件事：安装信号处理器、把"该关了"这个事实传达出去。
//! 它不知道连接、请求或 HTTP 的存在，因此可以被任何上层复用。
const std = @import("std");
const builtin = @import("builtin");
const Io = std.Io;

pub const Shutdown = struct {
    io: Io,
    /// 主循环置位，连接任务读取。
    flag: std.atomic.Value(bool) = .init(false),
    /// 在途连接或任务数。
    inflight: std.atomic.Value(u32) = .init(0),
    signals_installed: bool = false,
    previous_int: if (builtin.os.tag == .windows) void else std.posix.Sigaction = undefined,
    previous_term: if (builtin.os.tag == .windows) void else std.posix.Sigaction = undefined,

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
            const remaining = timeout.toNanoseconds() - elapsed.raw.toNanoseconds();
            if (remaining <= 0) return false;
            self.io.sleep(.fromNanoseconds(@min(remaining, tick.toNanoseconds())), .awake) catch return false;
        }
        return true;
    }

    /// 阻塞直到收到关闭请求，按 `poll_ms` 轮询。
    pub fn waitForRequest(self: *Shutdown, poll_ms: u32) void {
        const tick = Io.Duration.fromMilliseconds(poll_ms);
        while (!self.requested()) {
            if (self.signals_installed and signal_requested.load(.acquire)) {
                self.request();
                return;
            }
            self.io.sleep(tick, .awake) catch return;
        }
    }

    /// 每进程同一时刻只能有一个信号处理器所有者；须配对卸载。
    pub fn installSignalHandlers(self: *Shutdown) !void {
        if (signal_owner.swap(true, .acq_rel)) return error.SignalHandlersAlreadyInstalled;
        errdefer signal_owner.store(false, .release);
        signal_requested.store(false, .release);
        if (builtin.os.tag == .windows) {
            if (win.SetConsoleCtrlHandler(win.handler, 1) == 0) return error.SignalHandlerInstallFailed;
        } else {
            const act: std.posix.Sigaction = .{
                .handler = .{ .handler = posixHandler },
                .mask = std.posix.sigemptyset(),
                .flags = 0,
            };
            std.posix.sigaction(std.posix.SIG.INT, &act, &self.previous_int);
            std.posix.sigaction(std.posix.SIG.TERM, &act, &self.previous_term);
        }
        self.signals_installed = true;
    }

    pub fn uninstallSignalHandlers(self: *Shutdown) void {
        if (!self.signals_installed) return;
        if (builtin.os.tag == .windows) {
            // 保留所有权，避免卸载失败后重复注册。回调不引用应用内存。
            if (win.SetConsoleCtrlHandler(win.handler, 0) == 0) return;
        } else {
            std.posix.sigaction(std.posix.SIG.INT, &self.previous_int, null);
            std.posix.sigaction(std.posix.SIG.TERM, &self.previous_term, null);
        }
        self.signals_installed = false;
        signal_owner.store(false, .release);
    }
};

// 系统回调可能在别的线程运行，只访问进程静态存储。
var signal_owner: std.atomic.Value(bool) = .init(false);
var signal_requested: std.atomic.Value(bool) = .init(false);

fn posixHandler(_: std.posix.SIG) callconv(.c) void {
    signal_requested.store(true, .release);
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
                signal_requested.store(true, .release);
                return 1;
            },
            else => return 0,
        }
    }
} else struct {};
