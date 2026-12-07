const std = @import("std");

pub const Method = std.http.Method;
pub const Request = struct {
    method: Method = .GET,
    path: []const u8 = "/",
    headers: []const [2][]const u8 = &.{},
    body: []const u8 = "",
    auto_content_length: bool = true,
};

pub fn build(arena: std.mem.Allocator, req: Request) ![]const u8 {
    var buf: std.ArrayList(u8) = .empty;
    try buf.print(arena, "{s} {s} HTTP/1.1\r\nhost: test\r\n", .{ @tagName(req.method), req.path });
    var has_content_length = false;
    for (req.headers) |h| {
        try buf.print(arena, "{s}: {s}\r\n", .{ h[0], h[1] });
        if (std.ascii.eqlIgnoreCase(h[0], "content-length")) has_content_length = true;
    }
    if (req.body.len > 0 and req.auto_content_length and !has_content_length) try buf.print(arena, "content-length: {d}\r\n", .{req.body.len});
    try buf.appendSlice(arena, "connection: close\r\n\r\n");
    if (req.body.len > 0) try buf.appendSlice(arena, req.body);
    return buf.items;
}
