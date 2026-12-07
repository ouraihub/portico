const std = @import("std");
const Io = std.Io;
const net = Io.net;

fn serveOne(io: Io, listener: *net.Server) !void {
    const stream = try listener.accept(io);
    defer stream.close(io);
    var rbuf: [4096]u8 = undefined;
    var wbuf: [4096]u8 = undefined;
    var sr = stream.reader(io, &rbuf);
    var sw = stream.writer(io, &wbuf);
    var server = std.http.Server.init(&sr.interface, &sw.interface);
    var req = try server.receiveHead();
    const body = if (std.mem.eql(u8, req.head.target, "/ping")) "pong" else "nf";
    try req.respond(body, .{
        .keep_alive = false,
        .extra_headers = &.{.{ .name = "content-type", .value = "text/plain" }},
    });
}

test "std.http.Server loopback on Io.Threaded" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var addr = try net.IpAddress.parse("127.0.0.1", 0);
    var listener = try addr.listen(io, .{ .reuse_address = true });
    defer listener.deinit(io);
    const port = listener.socket.address.getPort();

    var fut = try io.concurrent(serveOne, .{ io, &listener });

    var caddr = try net.IpAddress.parse("127.0.0.1", port);
    const cs = try caddr.connect(io, .{ .mode = .stream });
    defer cs.close(io);
    var cw_buf: [256]u8 = undefined;
    var cw = cs.writer(io, &cw_buf);
    try cw.interface.writeAll("GET /ping HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n");
    try cw.interface.flush();

    var cr_buf: [1024]u8 = undefined;
    var cr = cs.reader(io, &cr_buf);
    const resp = try cr.interface.allocRemaining(std.testing.allocator, .limited(4096));
    defer std.testing.allocator.free(resp);

    try fut.await(io);
    try std.testing.expect(std.mem.startsWith(u8, resp, "HTTP/1.1 200 OK"));
    try std.testing.expect(std.mem.endsWith(u8, resp, "pong"));
}
