const std = @import("std");
const Dispatch = @import("dispatch.zig").Dispatch;

/// 请求处理回调：拿到已解析的请求头，自行写响应。
/// 生产路径由组合根注入 `Dispatch`；测试可注入固定响应。
pub const RequestHandler = struct {
    ptr: *anyopaque,
    call_fn: *const fn (ptr: *anyopaque, req: *std.http.Server.Request, scratch: std.mem.Allocator) void,

    pub fn call(self: RequestHandler, req: *std.http.Server.Request, scratch: std.mem.Allocator) void {
        self.call_fn(self.ptr, req, scratch);
    }

    /// 把 `Dispatch` 包成处理器。
    pub fn fromDispatch(d: *Dispatch) RequestHandler {
        return .{ .ptr = d, .call_fn = callDispatch };
    }

    fn callDispatch(ptr: *anyopaque, req: *std.http.Server.Request, scratch: std.mem.Allocator) void {
        const d: *Dispatch = @ptrCast(@alignCast(ptr));
        d.handle(req, scratch);
    }
};

/// 固定响应处理器，供测试与 M0 使用。
pub const FixedHandler = struct {
    body: []const u8,
    requests: std.atomic.Value(u64) = .init(0),

    pub fn handler(self: *FixedHandler) RequestHandler {
        return .{ .ptr = self, .call_fn = call };
    }

    fn call(ptr: *anyopaque, req: *std.http.Server.Request, _: std.mem.Allocator) void {
        const self: *FixedHandler = @ptrCast(@alignCast(ptr));
        _ = self.requests.fetchAdd(1, .monotonic);
        req.respond(self.body, .{
            .keep_alive = req.head.keep_alive,
            .extra_headers = &.{
                .{ .name = "content-type", .value = "text/plain; charset=utf-8" },
            },
        }) catch {
            req.head.keep_alive = false;
        };
    }
};
