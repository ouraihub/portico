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

    pub fn requireMediaType(self: *const Parts, media_type: []const u8) Error!void {
        const ct = self.header("content-type") orelse return error.UnsupportedMediaType;
        const semi = std.mem.indexOfScalar(u8, ct, ';') orelse ct.len;
        const media = std.mem.trim(u8, ct[0..semi], " ");
        if (!std.ascii.eqlIgnoreCase(media, media_type)) return error.UnsupportedMediaType;
    }

    pub fn readBodyBounded(self: *const Parts) Error![]const u8 {
        if (self.header("content-length")) |cl| {
            const n = std.fmt.parseInt(usize, std.mem.trim(u8, cl, " "), 10) catch
                return error.BadRequest;
            if (n > self.body_limit) return error.PayloadTooLarge;
        }
        const bytes = try self.body();
        if (bytes.len > self.body_limit) return error.PayloadTooLarge;
        return bytes;
    }

    fn noHeader(_: *anyopaque, _: []const u8) ?[]const u8 {
        return null;
    }

    fn noBody(_: *anyopaque, _: std.mem.Allocator) Error![]const u8 {
        return "";
    }
};

pub const Param = base.Param;
