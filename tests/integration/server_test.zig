const std = @import("std");
const Shutdown = @import("base").Shutdown;
const Server = @import("server").Server;
const FixedHandler = @import("server").FixedHandler;
const RequestHandler = @import("server").RequestHandler;

const Io = std.Io;
const testing = std.testing;

fn testIo() Io.Threaded {
    return .init(testing.allocator, .{});
}

test "stopAccepting is idempotent" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();
    // 显式停两次：第二次应当无副作用
    server.stopAccepting();
    server.stopAccepting();
}

test "serves one request end to end" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "portico ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const port = server.port();
    try testing.expect(port != 0);
    const resp = try roundTrip(io, port, "GET / HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    defer testing.allocator.free(resp);

    try testing.expect(std.mem.startsWith(u8, resp, "HTTP/1.1 200 OK"));
    try testing.expect(std.mem.endsWith(u8, resp, "portico ok"));
    try testing.expectEqual(@as(u64, 1), fixed.requests.load(.monotonic));
}

test "keep-alive serves two requests on one connection" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "x" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const resp = try roundTrip(io, server.port(), "GET /a HTTP/1.1\r\nhost: t\r\n\r\n" ++
        "GET /b HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    defer testing.allocator.free(resp);

    // 两个响应各出现一次状态行
    var count: usize = 0;
    var it = std.mem.splitSequence(u8, resp, "HTTP/1.1 200 OK");
    while (it.next()) |_| count += 1;
    try testing.expectEqual(@as(usize, 3), count); // 首尾各一段 + 2 个响应
    try testing.expectEqual(@as(u64, 2), fixed.requests.load(.monotonic));
}

const PendingHandler = struct {
    io: Io,
    entered: Io.Event = .unset,
    respond: Io.Event = .unset,
    canceled: std.atomic.Value(bool) = .init(false),

    fn call(ptr: *anyopaque, req: *std.http.Server.Request, _: std.mem.Allocator) void {
        const self: *PendingHandler = @ptrCast(@alignCast(ptr));
        self.entered.set(self.io);
        self.respond.wait(self.io) catch {
            self.canceled.store(true, .release);
            return;
        };
        req.respond("finished", .{ .keep_alive = false }) catch return;
    }
};

test "stopping accept preserves an in-flight HTTP response until drain" {
    try verifyDrain(false);
}

test "expired drain cancels an in-flight connection" {
    try verifyDrain(true);
}

fn verifyDrain(expire: bool) !void {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var pending: PendingHandler = .{ .io = io };
    const handler: RequestHandler = .{ .ptr = &pending, .call_fn = PendingHandler.call };
    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, handler);
    defer server.deinit();
    try server.start();

    const addr = try Io.net.IpAddress.parse("127.0.0.1", server.port());
    const stream = try addr.connect(io, .{ .mode = .stream });
    defer stream.close(io);
    var wbuf: [256]u8 = undefined;
    var writer = stream.writer(io, &wbuf);
    try writer.interface.writeAll("GET / HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    try writer.interface.flush();
    try pending.entered.waitTimeout(io, .{ .duration = .{
        .clock = .awake,
        .raw = Io.Duration.fromMilliseconds(2000),
    } });

    sh.request();
    server.stopAccepting();
    try testing.expectEqual(@as(u32, 1), sh.inflightCount());
    if (expire) {
        try testing.expect(!sh.drain(20, 5));
        server.cancelConnections();
        try testing.expect(pending.canceled.load(.acquire));
        try testing.expectEqual(@as(u32, 0), sh.inflightCount());
    } else {
        pending.respond.set(io);
        try testing.expect(sh.drain(2000, 5));
        var rbuf: [1024]u8 = undefined;
        var reader = stream.reader(io, &rbuf);
        const response = try reader.interface.allocRemaining(testing.allocator, .limited(1024));
        defer testing.allocator.free(response);
        try testing.expect(std.mem.startsWith(u8, response, "HTTP/1.1 200 OK"));
        try testing.expect(std.mem.endsWith(u8, response, "finished"));
    }
}

fn roundTrip(io: Io, port: u16, request: []const u8) ![]u8 {
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    const cs = try addr.connect(io, .{ .mode = .stream });
    defer cs.close(io);

    var wbuf: [1024]u8 = undefined;
    var cw = cs.writer(io, &wbuf);
    try cw.interface.writeAll(request);
    try cw.interface.flush();

    var rbuf: [8192]u8 = undefined;
    var cr = cs.reader(io, &rbuf);
    return cr.interface.allocRemaining(testing.allocator, .limited(256 * 1024));
}
