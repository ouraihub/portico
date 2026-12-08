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
            try input.requireMediaType("application/json");
            const bytes = try input.readBodyBounded();

            const value = std.json.parseFromSliceLeaky(T, input.allocator, bytes, .{}) catch |err|
                switch (err) {
                    error.OutOfMemory => return error.OutOfMemory,
                    else => return error.BadRequest,
                };
            return .{ .value = value };
        }
    };
}
