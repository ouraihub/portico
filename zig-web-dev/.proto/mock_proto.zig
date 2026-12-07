const std = @import("std");

pub fn main(init: std.process.Init) !void {
    _ = init.gpa;
    _ = init.io;
}

test "std.http.Server over in-memory reader/writer (MockMvc path)" {
    var in: std.Io.Reader = .fixed("GET /ping HTTP/1.1\r\nHost: x\r\n\r\n");
    var out: std.Io.Writer.Allocating = .init(std.testing.allocator);
    defer out.deinit();
    var server = std.http.Server.init(&in, &out.writer);
    var req = try server.receiveHead();
    try std.testing.expectEqualStrings("/ping", req.head.target);
    try req.respond("pong", .{ .keep_alive = false });
    try std.testing.expect(std.mem.endsWith(u8, out.written(), "pong"));
}
