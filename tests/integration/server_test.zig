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

test "single-request connections advertise close and discard pipelined requests" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "once" };
    var server = try Server.init(testing.allocator, io, .{
        .port = 0,
        .max_requests_per_connection = 1,
    }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const response = try roundTrip(io, server.port(), "GET /a HTTP/1.1\r\nhost: t\r\n\r\n" ++
        "GET /b HTTP/1.1\r\nhost: t\r\n\r\n");
    defer testing.allocator.free(response);
    try testing.expect(std.mem.find(u8, response, "\r\nconnection: close\r\n") != null);
    try testing.expectEqual(@as(u64, 1), fixed.requests.load(.monotonic));
}

const ReadProbe = struct {
    // Only the server in the incomplete-head test uses the wrapped Io.
    var first_read = Io.Event.unset;
    var next_read = Io.Event.unset;

    fn operate(userdata: ?*anyopaque, op: Io.Operation) Io.Cancelable!Io.Operation.Result {
        const threaded: *Io.Threaded = @ptrCast(@alignCast(userdata.?));
        const io = threaded.io();
        if (op == .net_read and first_read.isSet()) next_read.set(io);
        const result = try io.operate(op);
        if (op == .net_read) {
            if (result.net_read) |read| {
                if (read.data_len != 0) first_read.set(io);
            } else |_| {}
        }
        return result;
    }
};

test "canceling a connection awaiting the rest of its first head never dispatches" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var vtable = io.vtable.*;
    vtable.operate = ReadProbe.operate;
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "unexpected" };
    var server = try Server.init(testing.allocator, .{ .userdata = io.userdata, .vtable = &vtable }, .{
        .port = 0,
        .max_requests_per_connection = 1,
    }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const addr = try Io.net.IpAddress.parse("127.0.0.1", server.port());
    const stream = try addr.connect(io, .{ .mode = .stream });
    defer stream.close(io);
    var buffer: [128]u8 = undefined;
    var writer = stream.writer(io, &buffer);
    try writer.interface.writeAll("GET / HTTP/1.1\r\nhost: t\r\n");
    try writer.interface.flush();
    try ReadProbe.next_read.waitTimeout(io, .{ .duration = .{ .clock = .awake, .raw = .fromSeconds(5) } });
    try testing.expectEqual(@as(u64, 0), fixed.requests.load(.monotonic));

    sh.request();
    server.stopAccepting();
    server.cancelConnections();
    try testing.expectEqual(@as(u32, 0), sh.inflightCount());
    try testing.expectEqual(@as(u64, 0), fixed.requests.load(.monotonic));
    var data = [_][]u8{&buffer};
    const received = stream.read(io, &data) catch |err| switch (err) {
        error.ConnectionResetByPeer => 0,
        else => return err,
    };
    try testing.expectEqual(@as(usize, 0), received);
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
