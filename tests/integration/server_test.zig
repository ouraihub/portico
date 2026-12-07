const std = @import("std");
const Shutdown = @import("base").Shutdown;
const Server = @import("server").Server;
const FixedHandler = @import("server").FixedHandler;

const Io = std.Io;
const testing = std.testing;

fn testIo() Io.Threaded {
    return .init(testing.allocator, .{});
}

test "init binds on an ephemeral port" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();

    try testing.expect(server.port() != 0);
}

test "deinit twice via stopAccepting is safe" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    server.start() catch {};
    // 显式停两次：第二次应当无副作用
    server.stopAccepting();
    server.stopAccepting();
    server.deinit();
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

    const resp = try roundTrip(io, server.port(), "GET / HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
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
