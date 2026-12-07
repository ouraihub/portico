const std = @import("std");

pub const Response = struct {
    status: u16,
    head_raw: []const u8,
    body: []const u8,
    allocator: std.mem.Allocator,

    pub fn deinit(self: *Response) void {
        self.allocator.free(self.head_raw);
        self.allocator.free(self.body);
        self.* = undefined;
    }

    pub fn header(self: Response, name: []const u8) ?[]const u8 {
        var it = std.mem.splitSequence(u8, self.head_raw, "\r\n");
        while (it.next()) |line| {
            const colon = std.mem.indexOfScalar(u8, line, ':') orelse continue;
            const key = std.mem.trim(u8, line[0..colon], " ");
            if (!std.ascii.eqlIgnoreCase(key, name)) continue;
            return std.mem.trim(u8, line[colon + 1 ..], " ");
        }
        return null;
    }

    pub fn json(self: Response) !std.json.Parsed(std.json.Value) {
        return std.json.parseFromSlice(std.json.Value, self.allocator, self.body, .{});
    }
};

pub fn parse(allocator: std.mem.Allocator, raw: []const u8) !Response {
    const head_end = std.mem.indexOf(u8, raw, "\r\n\r\n") orelse return error.InvalidResponse;
    const head = raw[0..head_end];
    const body_start = head_end + 4;
    var it = std.mem.splitScalar(u8, head, ' ');
    _ = it.next();
    const status_text = it.next() orelse return error.InvalidResponse;
    const status = try std.fmt.parseInt(u16, status_text, 10);
    const fields_start = std.mem.indexOf(u8, head, "\r\n") orelse head.len;
    const fields = if (fields_start < head.len) head[fields_start + 2 ..] else "";
    return .{ .status = status, .head_raw = try allocator.dupe(u8, fields), .body = try allocator.dupe(u8, raw[body_start..]), .allocator = allocator };
}
