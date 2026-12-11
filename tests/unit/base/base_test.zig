const std = @import("std");
const base = @import("base");
const testing = std.testing;

test "options defaults are sane" {
    const o: base.Options = .{};
    try testing.expectEqual(@as(u16, 8080), o.port);
    try testing.expect(o.buffer_bytes >= 8 * 1024);
    try testing.expect(o.max_requests_per_connection > 0);
    try testing.expect(o.drain_timeout_ms > o.shutdown_poll_ms);
    try testing.expectEqual(@as(usize, 2 * 1024 * 1024), o.body_limit);
}

test "shutdown starts idle and not requested" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const sh = base.Shutdown.init(threaded.io());
    try testing.expect(!sh.requested());
    try testing.expectEqual(@as(u32, 0), sh.inflightCount());
}

test "shutdown request flips the flag" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var sh = base.Shutdown.init(threaded.io());
    sh.request();
    try testing.expect(sh.requested());
}

test "shutdown tracks inflight work" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var sh = base.Shutdown.init(threaded.io());
    sh.begin();
    sh.begin();
    try testing.expectEqual(@as(u32, 2), sh.inflightCount());
    sh.finish();
    try testing.expectEqual(@as(u32, 1), sh.inflightCount());
    sh.finish();
    try testing.expectEqual(@as(u32, 0), sh.inflightCount());
}

test "shutdown drains idle immediately" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var sh = base.Shutdown.init(io);
    const start = std.Io.Clock.Timestamp.now(io, .awake);
    try testing.expect(sh.drain(5000, 10));
    const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(io, .awake));
    try testing.expect(elapsed.raw.toMilliseconds() < 200);
}

test "shutdown drain times out while work remains" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var sh = base.Shutdown.init(io);
    sh.begin();
    const start = std.Io.Clock.Timestamp.now(io, .awake);
    try testing.expect(!sh.drain(60, 10));
    const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(io, .awake));
    try testing.expect(elapsed.raw.toMilliseconds() >= 50);
    sh.finish();
}

test "retry is bounded and preserves non-retryable failures" {
    const Probe = struct {
        fn run(calls: *usize, outcome: error{ Temporary, Permanent }, succeed: bool) error{ Temporary, Permanent }!u32 {
            calls.* += 1;
            if (succeed and calls.* == 2) return 17;
            return outcome;
        }
        fn transient(err: anyerror) bool {
            return err == error.Temporary;
        }
    };
    const delays: []const std.Io.Duration = &.{ .zero, .zero };
    var calls: usize = 0;
    try testing.expectEqual(17, try base.retry(testing.io, delays, Probe.transient, Probe.run, .{ &calls, error.Temporary, true }));
    try testing.expectEqual(2, calls);
    calls = 0;
    try testing.expectError(error.Temporary, base.retry(testing.io, delays, Probe.transient, Probe.run, .{ &calls, error.Temporary, false }));
    try testing.expectEqual(3, calls);
    calls = 0;
    try testing.expectError(error.Permanent, base.retry(testing.io, delays, Probe.transient, Probe.run, .{ &calls, error.Permanent, true }));
    try testing.expectEqual(1, calls);
}

test "canceling a retry delay prevents a second attempt" {
    const Io = std.Io;
    const Probe = struct {
        attempted: Io.Event = .unset,
        calls: usize = 0,

        fn run(self: *@This(), io: Io) error{Temporary}!void {
            self.calls += 1;
            self.attempted.set(io);
            return error.Temporary;
        }
        fn retryTemporary(err: anyerror) bool {
            return err == error.Temporary;
        }
        fn work(self: *@This(), io: Io) error{ Temporary, Canceled }!void {
            return base.retry(io, &.{.fromSeconds(2)}, retryTemporary, run, .{ self, io });
        }
    };
    var probe: Probe = .{};
    const io = testing.io;
    var task = try io.concurrent(Probe.work, .{ &probe, io });
    defer _ = task.cancel(io) catch {};
    try probe.attempted.waitTimeout(io, .{ .duration = .{ .clock = .awake, .raw = .fromSeconds(2) } });
    try testing.expectError(error.Canceled, task.cancel(io));
    try testing.expectEqual(1, probe.calls);
}

test "parallel batch drains once per index when the runtime cannot spawn" {
    const Io = std.Io;
    const Probe = struct {
        fn run(counts: *[4]u8, index: usize, slot: usize) Io.Cancelable!void {
            counts[index] += if (slot == 0) 1 else 2;
        }
    };
    var threaded: Io.Threaded = .init(testing.allocator, .{ .concurrent_limit = .nothing });
    defer threaded.deinit();
    const io = threaded.io();
    var counts: [4]u8 = @splat(0);
    try testing.expectError(error.InvalidConcurrency, base.parallel.parallelFor(io, counts.len, 0, &counts, Probe.run));
    try testing.expectEqual(0, (try base.parallel.parallelFor(io, 0, 3, &counts, Probe.run)).workers_started);
    try testing.expectEqual(1, (try base.parallel.parallelFor(io, counts.len, 3, &counts, Probe.run)).workers_started);
    try testing.expectEqual(@as([4]u8, @splat(1)), counts);
}

test "parallel batch propagates a callback cancellation from a child worker" {
    const Io = std.Io;
    const Probe = struct {
        calls: std.atomic.Value(usize) = .init(0),
        child_entered: Io.Event = .unset,
        caller_entered: Io.Event = .unset,
        io: Io,

        fn run(self: *@This(), _: usize, slot: usize) Io.Cancelable!void {
            _ = self.calls.fetchAdd(1, .monotonic);
            const deadline: Io.Timeout = .{ .duration = .{ .clock = .awake, .raw = .fromSeconds(2) } };
            if (slot == 0) {
                self.caller_entered.set(self.io);
                self.child_entered.waitTimeout(self.io, deadline) catch |err| switch (err) {
                    error.Timeout => return,
                    error.Canceled => return error.Canceled,
                };
                // Keep the caller in the group await path once all indices are claimed.
            } else {
                self.child_entered.set(self.io);
                self.caller_entered.waitTimeout(self.io, deadline) catch |err| switch (err) {
                    error.Timeout => return,
                    error.Canceled => return error.Canceled,
                };
                return error.Canceled;
            }
        }
    };
    var probe: Probe = .{ .io = testing.io };
    try testing.expectError(error.Canceled, base.parallel.parallelFor(testing.io, 2, 2, &probe, Probe.run));
    try testing.expectEqual(2, probe.calls.load(.monotonic));
}
