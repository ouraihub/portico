//! 请求分发：按 method + path 查路由表，命中则调处理器，否则写 404/405。
//!
//! 依赖方向：server → router → response → core → std。
//! 这一层知道 HTTP 语义（状态码、Allow 头），但不知道任何业务 handler 的签名——
//! handler 的调用由 `Dispatch.backend` 提供的回调完成（编译期由组合根绑定）。
//! 404/405 与业务错误同一形状：`response.writeProblem`。

const std = @import("std");
const router = @import("router");
const response = @import("response");

const Io = std.Io;
const Method = std.http.Method;
const Status = std.http.Status;
const Table = router.Table;
const Entry = router.declaration.Entry;
const Param = router.pattern.Param;

/// 调用业务 handler 的回调。由组合根提供。
///
/// 参数：
///   - `context`：app 层的不透明上下文（通常是 DI 容器状态）
///   - `entry`：命中的路由条目，内含编译期生成的调用器
///   - `req`：已解析的请求
///   - `params`：路径参数（只在本请求内有效）
///   - `template`：命中的模板，用于日志
///
/// 实现方负责写响应；不得抛错（错误在内部映射成响应）。
pub const InvokeFn = *const fn (
    context: *anyopaque,
    entry: *const Entry,
    req: *std.http.Server.Request,
    params: []const Param,
    template: []const u8,
    scratch: std.mem.Allocator,
) void;

/// 请求头解析后、路由匹配前执行。返回 null 放行，其他状态拒绝。
/// 支持 400、401、403；其他状态统一映射到 403。
pub const RequestGuard = struct {
    context: *const anyopaque,
    check: *const fn (*const anyopaque, *const std.http.Server.Request) ?Status,
};

pub const Dispatch = struct {
    table: *const Table,
    /// 传给 `invoke` 的不透明上下文。
    context: *anyopaque,
    invoke: InvokeFn,
    guard: ?RequestGuard = null,

    /// 处理一个请求。总是写一次响应。
    pub fn handle(self: Dispatch, req: *std.http.Server.Request, scratch: std.mem.Allocator) void {
        if (self.guard) |guard| {
            if (guard.check(guard.context, req)) |status| {
                const err = switch (status) {
                    .bad_request, .unauthorized, .forbidden => response.carrierOf(status),
                    else => error.Forbidden,
                };
                // 拒绝时直接发送最终响应，不发送 100 Continue 或等待请求体。
                req.head.expect = null;
                req.head.keep_alive = false;
                var buf: [256]u8 = undefined;
                response.writeError(req, err, "", &buf);
                return;
            }
        }

        // 1) 拆 target：`?` 之前是路径，之后是 query
        const target = req.head.target;
        const q = std.mem.indexOfScalar(u8, target, '?');
        const path = if (q) |i| target[0..i] else target;

        // 2) 匹配
        var params: [router.table.max_params]Param = undefined;
        var allowed: [router.table.max_allowed]Method = undefined;
        const m = self.table.match(req.head.method, path, &params, &allowed);

        switch (m.kind) {
            .found => {
                self.invoke(self.context, m.entry.?, req, m.params, m.template, scratch);
            },
            .method_not_allowed => {
                var allow_buf: [router.table.max_allow_bytes]u8 = undefined;
                const allow = router.table.formatAllow(m.allowed, &allow_buf);
                var buf: [256]u8 = undefined;
                response.writeProblem(req, response.entryOf(error.MethodNotAllowed), "", &.{}, &.{
                    .{ .name = "allow", .value = allow },
                }, &buf);
            },
            .not_found => {
                var buf: [256]u8 = undefined;
                response.writeError(req, error.NotFound, "", &buf);
            },
        }
    }
};
