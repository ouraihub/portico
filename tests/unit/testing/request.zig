const std = @import("std");
const testing = std.testing;
const request = @import("testing_request");
const build = request.build;

test "build request includes content length for body" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const raw = try build(arena.allocator(), .{ .method = .POST, .path = "/x", .body = "abc", .headers = &.{.{ "content-type", "application/json" }} });
    try testing.expect(std.mem.indexOf(u8, raw, "POST /x HTTP/1.1") != null);
    try testing.expect(std.mem.indexOf(u8, raw, "content-length: 3") != null);
    try testing.expect(std.mem.endsWith(u8, raw, "abc"));
}

test "build request without body has no content length" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const raw = try build(arena.allocator(), .{ .path = "/health" });
    try testing.expect(std.mem.indexOf(u8, raw, "content-length") == null);
}
