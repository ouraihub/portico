const std = @import("std");
const Io = std.Io;

// 用内存 reader/writer 驱动 std.http.Server，验证同一 Server 实例能连续处理多个请求。
test "std.http.Server handles sequential requests from one byte stream" {
    const raw =
        "GET /a HTTP/1.1\r\nHost: x\r\n\r\n" ++
        "GET /b HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n";

    var in: Io.Reader = .fixed(raw);
    var out: Io.Writer.Allocating = .init(std.testing.allocator);
    defer out.deinit();

    var server = std.http.Server.init(&in, &out.writer);

    var req1 = try server.receiveHead();
    try std.testing.expectEqualStrings("/a", req1.head.target);
    try req1.respond("A", .{ .keep_alive = true });

    var req2 = try server.receiveHead();
    try std.testing.expectEqualStrings("/b", req2.head.target);
    try req2.respond("B", .{ .keep_alive = false });

    const written = out.written();
    try std.testing.expect(std.mem.startsWith(u8, written, "HTTP/1.1 200 OK"));
    try std.testing.expect(std.mem.endsWith(u8, written, "B"));

    // 两段响应都在
    var it = std.mem.splitSequence(u8, written, "HTTP/1.1 200 OK");
    _ = it.next();
    try std.testing.expect(it.next() != null);
    try std.testing.expect(it.next() != null);
}
