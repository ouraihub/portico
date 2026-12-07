const core = @import("core");
const parts = @import("parts.zig");

pub const Error = parts.Error;

/// 单个请求头。头名不区分大小写；缺失时为 null，不报错。
pub fn Header(comptime name: []const u8) type {
    return struct {
        pub const extractor_kind = .header;
        value: ?[]const u8,

        pub fn extract(input: *const parts.Parts) Error!@This() {
            return .{ .value = input.header(name) };
        }
    };
}

/// 请求级字段校验收集器。
pub const Validation = struct {
    pub const extractor_kind = .validation;
    errors: *core.ValidationErrors,

    pub fn extract(input: *const parts.Parts) Error!@This() {
        return .{ .errors = input.validation orelse return error.Internal };
    }
};

/// 请求级分配器。
pub const RequestArena = struct {
    pub const extractor_kind = .arena;
    allocator: @import("std").mem.Allocator,

    pub fn extract(input: *const parts.Parts) Error!@This() {
        return .{ .allocator = input.allocator };
    }
};
