const std = @import("std");
const Io = std.Io;

pub const TestRequest = struct {
    method: std.http.Method = .GET,
    path: []const u8 = "/",
    headers: []const [2][]const u8 = &.{},
    body: []const u8 = "",
};

pub const TestResponse = struct {
    status: std.http.Status,
    headers: std.http.HeaderIterator,
    body: []const u8,

    pub fn deinit(self: *TestResponse, allocator: std.mem.Allocator) void {
        allocator.free(self.body);
    }
};

/// 与 MockMvc 等价：不开端口，用内存 Reader/Writer 驱动 std.http.Server。
/// handler 直接写响应，不经过路由（路由测试见 routing 单元测试）。
pub fn call(
    allocator: std.mem.Allocator,
    req: TestRequest,
    handler: anytype,
) !TestResponse {
    var req_buf = std.ArrayList(u8).empty;
    defer req_buf.deinit(allocator);

    try req_buf.print(allocator, "{s} {s} HTTP/1.1\r\nhost: test\r\n", .{ @tagName(req.method), req.path });
    for (req.headers) |h| try req_buf.print(allocator, "{s}: {s}\r\n", .{ h[0], h[1] });
    if (req.body.len > 0) try req_buf.print(allocator, "content-length: {d}\r\n", .{req.body.len});
    try req_buf.appendSlice(allocator, "connection: close\r\n\r\n");
    if (req.body.len > 0) try req_buf.appendSlice(allocator, req.body);

    const sentinel = try allocator.allocSentinel(u8, req_buf.items.len, 0);
    defer allocator.free(sentinel);
    @memcpy(sentinel, req_buf.items);

    var in: Io.Reader = .fixed(sentinel);
    var out: Io.Writer.Allocating = .init(allocator);
    defer out.deinit();

    var server = std.http.Server.init(&in, &out.writer);
    var r = try server.receiveHead();
    try handler(&r);

    const written = out.written();
    const head_end = std.mem.indexOf(u8, written, "\r\n\r\n") orelse return error.BadResponse;
    const status = try parseStatus(written[0..head_end]);

    return .{
        .status = status,
        .headers = undefined,
        .body = try allocator.dupe(u8, written[head_end + 4 ..]),
    };
}

fn parseStatus(head: []const u8) !std.http.Status {
    var it = std.mem.splitScalar(u8, head, ' ');
    _ = it.next(); // HTTP/1.1
    const code = it.next() orelse return error.BadResponse;
    const n = try std.fmt.parseInt(u10, code, 10);
    return @enumFromInt(n);
}

fn okHandler(r: *std.http.Server.Request) !void {
    try r.respond("hello", .{ .keep_alive = false, .extra_headers = &.{
        .{ .name = "content-type", .value = "text/plain" },
    } });
}

test "TestClient drives a request in memory" {
    var res = try call(std.testing.allocator, .{ .path = "/ping" }, okHandler);
    defer res.deinit(std.testing.allocator);
    try std.testing.expectEqual(std.http.Status.ok, res.status);
    try std.testing.expectEqualStrings("hello", res.body);
}
