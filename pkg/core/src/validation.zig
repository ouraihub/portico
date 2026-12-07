/// 一条字段级校验错误。
pub const FieldError = struct {
    field: []const u8,
    message: []const u8,
};

/// 字段校验错误收集器。定长、不分配，由框架在每个请求上提供。
pub const ValidationErrors = struct {
    pub const capacity = 16;

    items: [capacity]FieldError = undefined,
    len: usize = 0,
    dropped: usize = 0,

    pub fn add(self: *ValidationErrors, comptime field: []const u8, comptime message: []const u8) void {
        if (self.len == capacity) {
            self.dropped += 1;
            return;
        }
        self.items[self.len] = .{ .field = field, .message = message };
        self.len += 1;
    }

    pub fn isEmpty(self: *const ValidationErrors) bool {
        return self.len == 0;
    }

    pub fn slice(self: *const ValidationErrors) []const FieldError {
        return self.items[0..self.len];
    }
};
