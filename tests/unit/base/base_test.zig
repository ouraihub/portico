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

test "options support ephemeral port" {
    const o: base.Options = .{ .port = 0 };
    try testing.expectEqual(@as(u16, 0), o.port);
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
