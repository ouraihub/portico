const std = @import("std");
const parts = @import("parts.zig");

pub const Error = parts.Error;

/// 请求体 JSON，解析到 `T`。
pub fn Json(comptime T: type) type {
    return struct {
        pub const extractor_kind = .json;
        pub const consumes_body = true;
        value: T,

        pub fn extract(input: *const parts.Parts) Error!@This() {
            const ct = input.header("content-type") orelse return error.UnsupportedMediaType;
            if (!isJsonContentType(ct)) return error.UnsupportedMediaType;

            if (input.header("content-length")) |cl| {
                const n = std.fmt.parseInt(usize, std.mem.trim(u8, cl, " "), 10) catch
                    return error.BadRequest;
                if (n > input.body_limit) return error.PayloadTooLarge;
            }

            const bytes = try input.body();
            if (bytes.len > input.body_limit) return error.PayloadTooLarge;

            const value = std.json.parseFromSliceLeaky(T, input.allocator, bytes, .{}) catch |err|
                switch (err) {
                    error.OutOfMemory => return error.OutOfMemory,
                    else => return error.BadRequest,
                };
            return .{ .value = value };
        }
    };
}

fn isJsonContentType(ct: []const u8) bool {
    const semi = std.mem.indexOfScalar(u8, ct, ';') orelse ct.len;
    const media = std.mem.trim(u8, ct[0..semi], " ");
    return std.ascii.eqlIgnoreCase(media, "application/json");
}
