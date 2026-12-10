const std = @import("std");

pub const Result = struct {
    status: std.http.Status,
    len: usize,
    bytes: [8192]u8,
};

/// Calls only the application's IPv4 loopback listener. The caller selects the
/// registered operation's method/path/body and may cancel this through Io.
pub fn exchange(
    io: std.Io,
    port: u16,
    token: *const [64]u8,
    method: std.http.Method,
    path: []const u8,
    body: ?[]u8,
    result: *Result,
) !void {
    if (port == 0 or path.len == 0 or path[0] != '/') return error.InvalidRequest;
    for (path) |byte| if (byte < 0x20 or byte == 0x7f) return error.InvalidRequest;
    for (token) |byte| if (!std.ascii.isHex(byte)) return error.InvalidRequest;

    var url: [2080]u8 = undefined;
    const uri = try std.Uri.parse(try std.fmt.bufPrint(&url, "http://127.0.0.1:{d}{s}", .{ port, path }));
    var client: std.http.Client = .{ .allocator = std.heap.page_allocator, .io = io };
    defer client.deinit();
    client.read_buffer_size = 4096;

    const token_header = std.http.Header{ .name = @import("../../security.zig").token_header, .value = token };
    var req = try client.request(method, uri, .{
        .redirect_behavior = .unhandled,
        .keep_alive = false,
        .headers = .{
            .accept_encoding = .{ .override = "identity" },
            .content_type = if (body == null) .omit else .{ .override = "application/json" },
        },
        // Zig 0.17.1 does not write privileged_headers in sendHead. This
        // request has a fixed loopback authority and never follows redirects.
        .extra_headers = &.{token_header},
    });
    defer {
        if (req.connection) |connection| connection.closing = true;
        req.deinit();
    }
    if (body) |payload| try req.sendBodyComplete(payload) else try req.sendBodiless();
    var response = try req.receiveHead(&.{});
    if (response.head.content_encoding != .identity) return error.UnsupportedContentEncoding;
    const status = response.head.status;
    const capacity = 8192 - response.head.bytes.len;
    var transfer: [128]u8 = undefined;
    const reader = response.reader(&transfer);
    result.status = status;
    result.len = try reader.readSliceShort(result.bytes[0..capacity]);
    if (result.len == capacity) {
        var excess: [1]u8 = undefined;
        if (try reader.readSliceShort(&excess) != 0) return error.ResponseTooLarge;
    }
}
