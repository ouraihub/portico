const std = @import("std");
const Writer = @import("writer.zig").Writer;

/// An empty 303 response to an application-generated same-origin path.
/// The location bytes are borrowed until the response has been written.
pub const SeeOther = struct {
    location: []const u8,
    cache_control: ?[]const u8 = null,
    pub const status_code: std.http.Status = .see_other;

    /// Construct before committing a write so a bad destination cannot mask success.
    pub fn init(location: []const u8) error{BadRequest}!SeeOther {
        try validate(location);
        return .{ .location = location };
    }

    pub fn write(self: SeeOther, writer: *Writer) !void {
        try validate(self.location); // Also reject invalid values built as struct literals.
        writer.location = self.location;
        writer.cache_control = self.cache_control;
    }
};

fn validate(location: []const u8) error{BadRequest}!void {
    if (location.len == 0 or location[0] != '/' or std.mem.startsWith(u8, location, "//")) {
        return error.BadRequest;
    }
    for (location) |byte| {
        if (byte <= ' ' or byte == 0x7f or byte == '\\') return error.BadRequest;
    }
}
