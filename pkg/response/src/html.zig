const std = @import("std");
const Writer = @import("writer.zig").Writer;

/// Sends already-rendered HTML. The bytes must outlive response writing.
/// Escape dynamic text before wrapping it; this response does not escape again.
pub fn Html(comptime status: std.http.Status) type {
    return struct {
        value: []const u8,
        pub const status_code = status;
        pub const content_type = "text/html; charset=utf-8";

        pub fn write(self: @This(), writer: *Writer) !void {
            writer.borrowed_body = self.value;
        }
    };
}

/// Appends escaped HTML text or a double-quoted ordinary attribute value.
/// Not suitable for URLs, script, CSS, or event-handler attributes.
pub fn escape(writer: anytype, text: []const u8) !void {
    var start: usize = 0;
    for (text, 0..) |byte, i| {
        const entity = switch (byte) {
            '&' => "&amp;",
            '<' => "&lt;",
            '>' => "&gt;",
            '"' => "&quot;",
            '\'' => "&#39;",
            else => continue,
        };
        if (start < i) try writer.append(text[start..i]);
        try writer.append(entity);
        start = i + 1;
    }
    if (start < text.len) try writer.append(text[start..]);
}
