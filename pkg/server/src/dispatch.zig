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
) void;

pub const Dispatch = struct {
    table: *const Table,
    /// 传给 `invoke` 的不透明上下文。
    context: *anyopaque,
    invoke: InvokeFn,

    /// 处理一个请求。总是写一次响应。
    pub fn handle(self: Dispatch, req: *std.http.Server.Request) void {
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
                self.invoke(self.context, m.entry.?, req, m.params, m.template);
            },
            .method_not_allowed => {
                var allow_buf: [64]u8 = undefined;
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

// ---------------------------------------------------------------------------

const testing = std.testing;

fn makeEntries() [3]router.declaration.Entry {
    const H = struct {
        fn h() void {}
    };
    return .{
        .{
            .method = .GET,
            .template = "/health",
            .segments = comptime router.pattern.parsePattern("/health"),
            .endpoint = @ptrCast(&H.h),
            .type_name = "test.handler",
            .caller = testCaller,
            .param_shape = @splat(.unsupported),
            .param_len = 0,
            .param_count = 0,
            .controller = "test",
        },
        .{
            .method = .GET,
            .template = "/users/{id}",
            .segments = comptime router.pattern.parsePattern("/users/{id}"),
            .endpoint = @ptrCast(&H.h),
            .type_name = "test.handler",
            .caller = testCaller,
            .param_shape = @splat(.unsupported),
            .param_len = 0,
            .param_count = 1,
            .controller = "test",
        },
        .{
            .method = .POST,
            .template = "/users",
            .segments = comptime router.pattern.parsePattern("/users"),
            .endpoint = @ptrCast(&H.h),
            .type_name = "test.handler",
            .caller = testCaller,
            .param_shape = @splat(.unsupported),
            .param_len = 0,
            .param_count = 0,
            .controller = "test",
        },
    };
}

test "formatAllow writes comma separated list" {
    const methods = [_]Method{ .GET, .POST, .PUT };
    var buf: [32]u8 = undefined;
    try testing.expectEqualStrings("GET, POST, PUT", router.table.formatAllow(&methods, &buf));
}

test "table resolves found and 405 and 404" {
    var entries = makeEntries();
    var t = try Table.init(testing.allocator, &entries);
    defer t.deinit();

    var p: [router.table.max_params]Param = undefined;
    var a: [router.table.max_allowed]Method = undefined;

    try testing.expectEqual(router.MatchKind.found, t.match(.GET, "/health", &p, &a).kind);
    try testing.expectEqual(router.MatchKind.found, t.match(.GET, "/users/7", &p, &a).kind);
    try testing.expectEqual(router.MatchKind.method_not_allowed, t.match(.GET, "/users", &p, &a).kind);
    try testing.expectEqual(router.MatchKind.not_found, t.match(.GET, "/missing", &p, &a).kind);
}

test "query string is stripped before matching" {
    var entries = makeEntries();
    var t = try Table.init(testing.allocator, &entries);
    defer t.deinit();

    var p: [router.table.max_params]Param = undefined;
    var a: [router.table.max_allowed]Method = undefined;

    // 模拟 Dispatch.handle 里的切分
    const target = "/users/42?x=1&y=2";
    const i = std.mem.indexOfScalar(u8, target, '?').?;
    const path = target[0..i];
    try testing.expectEqualStrings("/users/42", path);

    const m = t.match(.GET, path, &p, &a);
    try testing.expectEqual(router.MatchKind.found, m.kind);
    try testing.expectEqualStrings("42", m.params[0].value);
}

fn testCaller(
    _: *anyopaque,
    _: *const router.declaration.Entry,
    _: *std.http.Server.Request,
    _: []const Param,
    _: []const u8,
    _: *const @import("extract").Parts,
    _: *router.declaration.CallOutcome,
) void {}
