const Writer = @import("writer.zig").Writer;

/// A fixed-path resource handler. Bytes and metadata have static lifetime.
/// Use `Embedded(mime, bytes).serve` with `get`; default caching is no-cache.
pub fn Embedded(comptime mime: []const u8, comptime bytes: []const u8) type {
    return EmbeddedWithCache(mime, bytes, "no-cache");
}

/// Like Embedded, with an explicit Cache-Control header.
pub fn EmbeddedWithCache(
    comptime mime: []const u8,
    comptime bytes: []const u8,
    comptime cache_control: []const u8,
) type {
    validateHeader(mime);
    validateHeader(cache_control);
    return struct {
        pub const content_type = mime;

        pub fn serve() @This() {
            return .{};
        }

        pub fn write(_: @This(), writer: *Writer) !void {
            writer.cache_control = cache_control;
            writer.borrowed_body = bytes;
        }
    };
}

fn validateHeader(comptime value: []const u8) void {
    comptime {
        if (value.len == 0) @compileError("embedded resource requires nonempty header values");
        for (value) |byte| {
            if (byte < ' ' or byte == 0x7f) {
                @compileError("embedded resource header values cannot contain control characters");
            }
        }
    }
}
