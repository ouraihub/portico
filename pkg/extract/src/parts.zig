const std = @import("std");
const core = @import("core");
const response = @import("response");
const base = @import("base");

pub const Error = response.Error;

/// 提取器可用的请求信息。由 app 层填充，生命周期为一个请求。
pub const Parts = struct {
    params: []const Param = &.{},
    query_raw: []const u8 = "",
    header_fn: *const fn (ctx: *anyopaque, name: []const u8) ?[]const u8 = noHeader,
    header_ctx: ?*anyopaque = null,
    body_fn: *const fn (ctx: *anyopaque, allocator: std.mem.Allocator) Error![]const u8 = noBody,
    body_ctx: ?*anyopaque = null,
    body_limit: usize = 2 * 1024 * 1024,
    validation: ?*core.ValidationErrors = null,
    allocator: std.mem.Allocator,

    pub fn header(self: *const Parts, name: []const u8) ?[]const u8 {
        return self.header_fn(self.header_ctx orelse @ptrCast(@constCast(self)), name);
    }

    pub fn body(self: *const Parts) Error![]const u8 {
        return self.body_fn(self.body_ctx orelse @ptrCast(@constCast(self)), self.allocator);
    }

    fn noHeader(_: *anyopaque, _: []const u8) ?[]const u8 {
        return null;
    }

    fn noBody(_: *anyopaque, _: std.mem.Allocator) Error![]const u8 {
        return "";
    }
};

pub const Param = base.Param;
