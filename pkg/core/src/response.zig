const std = @import("std");
const FieldError = @import("validation.zig").FieldError;

/// 错误响应体：`{"code":2002,"message":"…","trace_id":"…","errors":[…]}`。
pub const ErrorResponse = struct {
    code: u32,
    message: []const u8,
    trace_id: []const u8,
    errors: ?[]const FieldError = null,
};
