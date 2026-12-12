const std = @import("std");
const portico = @import("portico");
const session = @import("service/session.zig");
const reply = @import("controller/reply.zig");
const win = std.os.windows;
const Io = std.Io;
const eql = std.mem.eql;
const suffix = ".trycloudflare.com";
const entry = @import("online_panel.zig").entry;
pub const route = "/api/desktop/public_tunnel";

const Phase = enum { idle, starting, published, failed };
const Failure = enum { plugin_missing, launch_failed, exited, timed_out, rate_limited };
const Command = struct {
    action: enum { status, start, stop },
};

pub const Tunnel = struct {
    io: Io,
    plugin: []const u8,
    system_root: ?[]const u8,
    port: u16,
    logger: portico.log.Logger,
    // Command serialization is separate from request-host and worker state.
    commands: Io.Mutex = .init,
    state: Io.Mutex = .init,
    worker: ?std.Thread = null,
    stopping: std.atomic.Value(bool) = .init(false),
    phase: Phase = .idle,
    failure: ?Failure = null,
    host: [63 + suffix.len]u8 = undefined,
    host_len: usize = 0,

    pub fn matches(self: *Tunnel, host: []const u8) bool {
        self.state.lockUncancelable(self.io);
        defer self.state.unlock(self.io);
        return self.phase == .published and eql(u8, host, self.host[0..self.host_len]);
    }

    fn status(self: *Tunnel, arena: std.mem.Allocator) portico.Error!reply.Reply {
        self.state.lockUncancelable(self.io);
        defer self.state.unlock(self.io);
        return reply.json(arena, .{
            .phase = self.phase,
            .failure = self.failure,
            .url = if (self.phase == .published) try std.fmt.allocPrint(arena, "https://{s}" ++ entry, .{self.host[0..self.host_len]}) else null,
        });
    }

    fn start(self: *Tunnel) !void {
        self.commands.lockUncancelable(self.io);
        defer self.commands.unlock(self.io);
        self.state.lockUncancelable(self.io);
        const active = self.phase == .starting or self.phase == .published;
        self.state.unlock(self.io);
        if (active) return error.Conflict;
        self.stopLocked();
        self.setPhase(.starting, null);
        self.logger.info("workbench.tunnel.starting", .{});
        self.worker = std.Thread.spawn(.{}, runWorker, .{self}) catch |err| {
            self.reportFailure(.launch_failed, err);
            return err;
        };
    }

    pub fn stop(self: *Tunnel) void {
        self.commands.lockUncancelable(self.io);
        defer self.commands.unlock(self.io);
        self.stopLocked();
    }

    fn stopLocked(self: *Tunnel) void {
        self.stopping.store(true, .release);
        self.setPhase(.idle, null);
        if (self.worker) |worker| {
            worker.join();
            self.worker = null;
            self.logger.info("workbench.tunnel.stopped", .{});
        }
        self.setPhase(.idle, null);
        self.stopping.store(false, .release);
    }

    fn setPhase(self: *Tunnel, phase: Phase, failure: ?Failure) void {
        self.state.lockUncancelable(self.io);
        defer self.state.unlock(self.io);
        self.phase = phase;
        self.failure = failure;
        self.host_len = 0;
    }

    fn reportFailure(self: *Tunnel, failure: Failure, err: anyerror) void {
        self.setPhase(.failed, failure);
        self.logger.warn("workbench.tunnel.failed", .{ .phase = failure, .reason = portico.log.Safe{ .text = @errorName(err) } });
    }

    fn runWorker(self: *Tunnel) void {
        self.serve() catch |err| {
            if (!self.stopping.load(.acquire)) self.reportFailure(switch (err) {
                error.FileNotFound => .plugin_missing,
                error.PluginExited, error.CloudflareDnsLookupFailed => .exited,
                error.CloudflareRateLimited => .rate_limited,
                error.TimedOut => .timed_out,
                else => .launch_failed,
            }, err);
        };
    }

    fn serve(self: *Tunnel) !void {
        const job = CreateJobObjectW(null, null) orelse return error.JobUnavailable;
        defer win.CloseHandle(job);
        var limits: JobLimits = .{ .basic = .{ .flags = 0x2000 } }; // KILL_ON_JOB_CLOSE
        if (SetInformationJobObject(job, 9, &limits, @sizeOf(JobLimits)) == 0) return error.JobUnavailable;

        var local: ["http://127.0.0.1:65535".len]u8 = undefined;
        const url = try std.fmt.bufPrint(&local, "http://127.0.0.1:{d}", .{self.port});
        // Do not inherit TUNNEL_* variables, database credentials, or the user's Cloudflare configuration.
        var env = std.process.Environ.Map.init(std.heap.page_allocator);
        defer env.deinit();
        if (self.system_root) |root| try env.put("SystemRoot", root); // Required by Winsock DNS providers.
        var child = try std.process.spawn(self.io, .{
            .argv = &.{ self.plugin, "tunnel", "--config", "NUL", "--url", url, "--no-autoupdate", "--protocol", "http2" },
            .environ_map = &env,
            .stdin = .ignore,
            .stdout = .ignore,
            .stderr = .pipe,
            .create_no_window = true,
            .start_suspended = true,
        });
        defer child.kill(self.io);
        if (AssignProcessToJobObject(job, child.id.?) == 0 or win.ntdll.NtResumeThread(child.thread_handle, null) != .SUCCESS)
            return error.JobUnavailable;
        const pipe = child.stderr.?;
        const started = Io.Clock.Timestamp.now(self.io, .awake);
        var published = false;
        var parser: StartupOutput = .{};
        var bytes: [2048]u8 = undefined;
        while (!self.stopping.load(.acquire)) {
            var available: u32 = 0;
            if (PeekNamedPipe(pipe.handle, null, 0, null, &available, null) == 0) return error.PluginExited;
            if (available > 0) {
                const n = try pipe.readStreaming(self.io, &.{bytes[0..@min(available, bytes.len)]});
                if (!published) {
                    for (bytes[0..n]) |byte| parser.feed(byte);
                    if (parser.failure) |err| return err;
                    if (parser.ready()) {
                        self.state.lockUncancelable(self.io);
                        if (!self.stopping.load(.acquire)) {
                            @memcpy(self.host[0..parser.host_len], parser.host[0..parser.host_len]);
                            self.host_len = parser.host_len;
                            self.phase = .published;
                            published = true;
                        }
                        self.state.unlock(self.io);
                        if (published) self.logger.info("workbench.tunnel.published", .{});
                    }
                }
            }
            if (!published and started.durationTo(Io.Clock.Timestamp.now(self.io, .awake)).raw.toMilliseconds() >= 30_000)
                return error.TimedOut;
            if (available == 0) try Io.sleep(self.io, .fromMilliseconds(100), .awake);
        }
    }
};

pub const Controller = struct {
    pub const routes = .{portico.post(route, control)};

    fn control(s: *session.Session, a: portico.RequestArena, proof: session.Session.DesktopProof, cookie: session.Session.Cookie, body: portico.Json(Command)) portico.Error!reply.Reply {
        try s.requireDesktopAdmin(a.allocator, proof, cookie);
        const tunnel = s.tunnel orelse return error.ServiceUnavailable;
        switch (body.value.action) {
            .start => tunnel.start() catch |err| return reply.map(err),
            .stop => tunnel.stop(),
            .status => {},
        }
        return tunnel.status(a.allocator);
    }
};

const StartupOutput = struct {
    line: [2048]u8 = undefined,
    len: usize = 0,
    host: [63 + suffix.len]u8 = undefined,
    host_len: usize = 0,
    connected: bool = false,
    failure: ?error{ CloudflareDnsLookupFailed, CloudflareRateLimited } = null,

    fn feed(self: *StartupOutput, byte: u8) void {
        if (byte == '\n') {
            if (self.len <= self.line.len) self.parseLine(self.line[0..self.len]);
            self.len = 0;
        } else if (self.len <= self.line.len) {
            if (self.len < self.line.len) self.line[self.len] = byte;
            self.len += 1;
        }
    }

    fn parseLine(self: *StartupOutput, line: []const u8) void {
        if (std.mem.startsWith(u8, line, "quick tunnel provisioning failed with status 429:")) self.failure = error.CloudflareRateLimited;
        if (std.mem.startsWith(u8, line, "failed to request quick Tunnel:") and std.mem.indexOf(u8, line, "lookup api.trycloudflare.com:") != null)
            self.failure = error.CloudflareDnsLookupFailed;
        const info = std.mem.indexOf(u8, line, " INF ") orelse return;
        const message = std.mem.trim(u8, line[info + " INF ".len ..], " \r|");
        if (std.mem.startsWith(u8, message, "Registered tunnel connection ")) self.connected = true;
        const prefix = "https://";
        if (!std.mem.startsWith(u8, message, prefix) or !std.mem.endsWith(u8, message, suffix)) return;
        const host = message[prefix.len..];
        const label = host[0 .. host.len - suffix.len];
        if (label.len == 0 or label.len > 63 or label[0] == '-' or label[label.len - 1] == '-') return;
        for (label) |c| if (!std.ascii.isLower(c) and !std.ascii.isDigit(c) and c != '-') return;
        @memcpy(self.host[0..host.len], host);
        self.host_len = host.len;
    }

    fn ready(self: *const StartupOutput) bool {
        return self.host_len != 0 and self.connected;
    }
};

const JobLimits = extern struct {
    basic: extern struct {
        process_time: i64 = 0,
        job_time: i64 = 0,
        flags: u32,
        min_working_set: usize = 0,
        max_working_set: usize = 0,
        process_count: u32 = 0,
        affinity: usize = 0,
        priority: u32 = 0,
        scheduling: u32 = 0,
    },
    io_counters: [6]u64 = @splat(0),
    memory_limits: [4]usize = @splat(0),
};
extern "kernel32" fn CreateJobObjectW(?*const anyopaque, ?[*:0]const u16) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn SetInformationJobObject(win.HANDLE, c_int, *const anyopaque, u32) callconv(.winapi) i32;
extern "kernel32" fn AssignProcessToJobObject(win.HANDLE, win.HANDLE) callconv(.winapi) i32;
extern "kernel32" fn PeekNamedPipe(win.HANDLE, ?*anyopaque, u32, ?*u32, *u32, ?*u32) callconv(.winapi) i32;

test "only a connected Quick Tunnel with an exact public hostname is published" {
    var output: StartupOutput = .{};
    for ("stamp INF | https://wrong.trycloudflare.com.evil.test |\r\n") |c| output.feed(c);
    try std.testing.expectEqual(@as(usize, 0), output.host_len);
    for ("stamp INF | https://a-test.trycloudflare.com |\r\n") |c| output.feed(c);
    try std.testing.expect(!output.ready());
    for ("stamp INF Registered tunnel connection connIndex=0\r\n") |c| output.feed(c);
    try std.testing.expect(output.ready());
    try std.testing.expectEqualStrings("a-test.trycloudflare.com", output.host[0..output.host_len]);
}

test "Cloudflare provisioning throttling is reported without retaining the response" {
    var output: StartupOutput = .{};
    for ("quick tunnel provisioning failed with status 429: [10000] Tunnelstore request failed\r\n") |c| output.feed(c);
    try std.testing.expectEqual(error.CloudflareRateLimited, output.failure.?);
    try std.testing.expect(!output.ready());
}
