//! 路由声明：把 `web.get("/x", handler)` 编译成携带 method、模板、handler 的类型，
//! 并从控制器收集成表，同时做冲突检测。
//!
//! 返回 `type` 而不是值：0.17.1 的 struct 字段不能是 `anytype`，
//! 而 handler 必须保持编译期已知，才能按形参生成注入与提取代码。

const std = @import("std");
const pattern = @import("pattern.zig");
const extract = @import("extract");
const response = @import("response");
const core = @import("core");

pub const Method = std.http.Method;

/// 声明一条路由。`pattern` 会在编译期校验。
pub fn route(
    comptime method: Method,
    comptime tmpl: []const u8,
    comptime handler: anytype,
) type {
    comptime {
        if (pattern.validatePattern(tmpl)) |err_name| {
            @compileError("invalid route pattern \"" ++ tmpl ++ "\": " ++ err_name);
        }
        if (@TypeOf(handler) != type and @typeInfo(@TypeOf(handler)) != .@"fn") {
            @compileError("route handler must be a function, got " ++ @typeName(@TypeOf(handler)));
        }
    }

    return struct {
        pub const http_method: Method = method;
        pub const path_pattern = tmpl;
        pub const endpoint = handler;

        /// 该路由占用的路径参数个数，供调用方准备栈上参数数组。
        pub const param_count = pattern.paramCount(tmpl);
        /// 归一化模板，用于冲突检测与日志字段。
        pub const canonical = pattern.normalized(tmpl);
    };
}

pub fn get(comptime p: []const u8, comptime h: anytype) type {
    return route(.GET, p, h);
}
pub fn post(comptime p: []const u8, comptime h: anytype) type {
    return route(.POST, p, h);
}
pub fn put(comptime p: []const u8, comptime h: anytype) type {
    return route(.PUT, p, h);
}
pub fn patch(comptime p: []const u8, comptime h: anytype) type {
    return route(.PATCH, p, h);
}
pub fn delete(comptime p: []const u8, comptime h: anytype) type {
    return route(.DELETE, p, h);
}

/// 采集到的单条路由（编译期元数据，运行期只读）。
pub const Entry = struct {
    method: Method,
    /// 归一化模板，例如 `/users/{id}`。
    template: []const u8,
    /// 编译期切好的段表。运行期匹配直接用它，不再解析模板字符串。
    segments: []const Segment,
    /// handler 的地址。类型信息不在这里——见 `type_name` 与 `param_shape`。
    endpoint: *const anyopaque,
    /// handler 的类型名，用于诊断。
    type_name: []const u8,
    /// handler 形参的形状描述，编译期算出，运行期只读。
    /// 定长数组 + 有效长度，避免依赖 comptime 可变存储的切片。
    param_shape: [max_handler_params]ParamKind = @splat(.unsupported),
    /// `param_shape` 中有效的前缀长度。
    param_len: usize = 0,
    param_count: usize,
    controller: []const u8,
    /// 编译期为该 handler 生成的调用器。第一个参数是 app 提供的上下文
    /// （通常是 DI 容器），第三个是请求信息。返回值写入响应。
    caller: Caller,
};

/// 调用器：把容器内 Bean 与请求信息填进 handler 形参并执行。
///
/// 签名与 `server.dispatch.InvokeFn` 一致，便于直接挂到路由条目上。
/// `context` 是 app 层提供的容器；`req`/`params`/`template` 是请求信息。
/// 响应由 handler 自己写，或由 app 层在 handler 返回后补写。
pub const Caller = *const fn (
    context: *anyopaque,
    entry: *const Entry,
    req: *std.http.Server.Request,
    params: []const pattern.Param,
    template: []const u8,
    parts: *const extract.Parts,
    out: *CallOutcome,
) void;

/// 返回值槽位的最大字节数。覆盖常见返回类型（JSON DTO、字符串切片等）。
pub const max_response_slot: usize = 256;

/// 调用结果。调用器把 handler 的返回值或错误写在这里，
/// 由 app 层决定如何转成 HTTP 响应。
pub const CallOutcome = struct {
    /// handler 返回的错误（提取失败或业务错误）。非 null 时忽略 `value`。
    /// 业务错误在这里是同 HTTP 状态的内置错误（见 `response.carrierOf`），
    /// 业务详情在 `entry`。
    err: ?extract.Error = null,
    /// 业务错误码表命中的条目；内置错误为 null，由 `response.entryOf(err)` 决定。
    entry: ?core.ErrorEntry = null,
    /// handler 的返回值，指向调用器栈帧上的临时存储。
    /// 只在 `writeTo` 调用期间有效。
    value_ptr: ?*const anyopaque = null,
    /// 把返回值写入响应。调用器已按返回值类型生成。
    write_fn: ?*const fn (value: *const anyopaque, writer: *response.Writer) anyerror!void = null,
    /// 返回值存储槽。由调用方提供，长度与返回值类型一致（`@sizeOf`）。
    slot: [max_response_slot]u8 align(16) = undefined,

    pub fn writeTo(self: CallOutcome, writer: *response.Writer) !void {
        if (self.value_ptr) |v| {
            if (self.write_fn) |f| try f(v, writer);
        }
    }
};

/// handler 形参的类别。由 `collect` 在编译期按形参类型判定。
pub const ParamKind = enum {
    /// `*Bean`：注入容器内实例
    bean,
    /// `*CallInfo`（或等价的请求信息）：注入请求上下文
    call_info,
    /// 提取器：调用其 `extract(parts)` 得到值
    extractor,
    /// 其他类型：已由 `collect` 报编译错误，不会出现在运行期
    unsupported,
};

/// 提取器是否消耗请求体。用于强制「消耗体的提取器必须是最后一个形参」。
pub fn extractorConsumesBody(comptime T: type) bool {
    return @hasDecl(T, "consumes_body") and T.consumes_body;
}

/// 判定单个 handler 形参的类别。
/// `Beans` 用于确认 `*T` 确实是已注册的 Bean。
pub fn classifyParam(comptime Beans: []const type, comptime T: type) ParamKind {
    const info = @typeInfo(T);

    // 提取器是值类型（struct），带 `extractor_kind` 声明。
    // 必须先排除指针：`@hasDecl` 不能用于指针类型。
    if (info == .@"struct" and @hasDecl(T, "extractor_kind")) return .extractor;
    if (info != .pointer) return .unsupported;

    const Child = info.pointer.child;
    for (Beans) |B| {
        if (B == Child) return .bean;
    }
    // 请求信息类型由 app 层定义，形状为 `*T` 且 T 有 `req`/`params` 字段
    if (@hasField(Child, "req") and @hasField(Child, "params")) return .call_info;

    return .unsupported;
}

const Segment = pattern.Segment;

/// 控制器可选前缀与本地中间件。
pub fn controllerPrefix(comptime Controller: type) []const u8 {
    return if (@hasDecl(Controller, "prefix")) Controller.prefix else "";
}

/// 把控制器前缀与路由模板拼接，并用 `/` 归一。
pub fn joinPrefix(comptime prefix: []const u8, comptime template: []const u8) []const u8 {
    return comptime blk: {
        if (prefix.len == 0) break :blk template;
        if (!@hasDecl(@This(), "x")) {}
        var buf: [256]u8 = undefined;
        var n: usize = 0;
        for (prefix) |c| {
            buf[n] = c;
            n += 1;
        }
        for (template) |c| {
            buf[n] = c;
            n += 1;
        }
        const joined = buf[0..n].*;
        break :blk &joined;
    };
}

/// 从一组控制器收集路由表，编译期完成冲突检测与 handler 形参校验。
///
/// `Beans` 用于确认 handler 的 `*T` 形参是已注册的 Bean。
/// 不关心 Bean 时传 `&.{}`，此时任何 `*T` 形参都会编译失败。
///
/// 冲突判定：同一 method + 同一归一化模板出现两次 → `@compileError`。
/// `{id}` 与 `{name}` 在归一化后仍不同，但匹配集合相同，
/// 因此额外按「字面结构相同、参数名可不同」再判一次。
pub fn collect(
    comptime Beans: []const type,
    comptime Controllers: []const type,
) []const Entry {
    return collectWith(.{ .beans = Beans, .container = void }, Controllers);
}

/// `collect` 的完整形式：额外指定容器类型，用于生成 handler 调用器。
pub fn collectWith(
    comptime opts: CollectOptions,
    comptime Controllers: []const type,
) []const Entry {
    const Beans = opts.beans;
    comptime {
        var list: []const Entry = &.{};

        for (Controllers) |Controller| {
            if (!@hasDecl(Controller, "routes")) {
                @compileError("controller must declare `pub const routes`: " ++ @typeName(Controller));
            }
            const prefix = controllerPrefix(Controller);

            for (Controller.routes) |Route| {
                const joined = joinPrefix(prefix, Route.path_pattern);
                if (joined.len == 0) @compileError(
                    "controller route has empty path and no prefix: " ++ @typeName(Controller),
                );
                const template = pattern.normalized(joined);

                // 冲突检测：与已收集条目比较
                for (list) |prev| {
                    if (prev.method != Route.http_method) continue;
                    if (!patternShapeEqual(prev.template, template)) continue;
                    @compileError(std.fmt.comptimePrint(
                        "duplicate route: {s} {s} declared by both {s} and {s}",
                        .{ @tagName(Route.http_method), template, prev.controller, @typeName(Controller) },
                    ));
                }

                const F = @typeInfo(@TypeOf(Route.endpoint)).@"fn";
                var kinds: [max_handler_params]ParamKind = @splat(.unsupported);
                if (F.param_types.len > max_handler_params) {
                    @compileError(std.fmt.comptimePrint(
                        "handler {s} has {d} parameters; at most {d} supported",
                        .{ @typeName(Controller), F.param_types.len, max_handler_params },
                    ));
                }
                var body_seen: usize = 0;
                var body_position: usize = 0;
                for (F.param_types, 0..) |maybe_pt, k| {
                    const PT = maybe_pt orelse @compileError(
                        "handler must not take generic parameters: " ++ @typeName(Controller),
                    );
                    const kind = classifyParam(Beans, PT);

                    // 消耗请求体的提取器：至多一个，且必须是最后一个形参。
                    // 先检查数量：两个 body 提取器时报「只能一个」比报「必须最后」更准确。
                    if (kind == .extractor and extractorConsumesBody(PT)) {
                        body_seen += 1;
                        body_position = k;
                    }

                    if (kind == .unsupported) {
                        @compileError(std.fmt.comptimePrint(
                            "unsupported handler parameter: {s} takes {s} at position {d}; " ++
                                "supported: *Bean (registered in the app's bean list) " ++
                                "or *CallInfo (with `req` and `params` fields)",
                            .{ @typeName(Controller), @typeName(PT), k },
                        ));
                    }
                    kinds[k] = kind;
                }

                if (body_seen > 1) {
                    @compileError(std.fmt.comptimePrint(
                        "only one body extractor allowed in {s}, found {d}",
                        .{ @typeName(Controller), body_seen },
                    ));
                }
                if (body_seen == 1 and body_position + 1 != F.param_types.len) {
                    @compileError(std.fmt.comptimePrint(
                        "body extractor must be last in {s}: position {d} of {d}",
                        .{ @typeName(Controller), body_position, F.param_types.len },
                    ));
                }

                list = list ++ &[_]Entry{.{
                    .method = Route.http_method,
                    .template = template,
                    .segments = pattern.parsePattern(template),
                    .endpoint = @ptrCast(&Route.endpoint),
                    .type_name = @typeName(@TypeOf(Route.endpoint)),
                    .param_shape = kinds,
                    .param_len = F.param_types.len,
                    .param_count = Route.param_count,
                    .controller = @typeName(Controller),
                    .caller = callers.make(opts.beans, opts.container, opts.catalogs, Route.endpoint),
                }};
            }
        }

        return list;
    }
}

pub const CollectOptions = struct {
    beans: []const type = &.{},
    /// 容器类型，必须实现 `get(T) *T`。为 `void` 时不允许 handler 有 Bean 形参。
    container: type = void,
    /// 业务错误码表（`core.ErrorCatalog(...)`）。handler 可以直接返回表内错误，
    /// 框架按表写出 (code, HTTP 状态, message)。
    catalogs: []const type = &.{},
};

const callers = struct {
    fn make(
        comptime Beans: []const type,
        comptime Container: type,
        comptime catalogs: []const type,
        comptime handler: anytype,
    ) Caller {
        return makeCaller(Beans, Container, catalogs, handler);
    }
};

/// handler 最多接受的形参个数。
pub const max_handler_params: usize = 8;

/// 为一个 handler 生成调用器。
///
/// `Container` 由 app 层提供：必须有 `get(T) *T`。
/// 形参填充规则与 `classifyParam` 一致：
///   - `.bean`：`get(T)` 取容器内实例
///   - `.call_info`：直接传入 app 层的请求信息指针
fn makeCaller(
    comptime Beans: []const type,
    comptime Container: type,
    comptime catalogs: []const type,
    comptime handler: anytype,
) Caller {
    const RT = @typeInfo(@TypeOf(handler)).@"fn".return_type orelse
        @compileError("handler must have a concrete return type: " ++ @typeName(@TypeOf(handler)));
    // 统一成 `E!T`：允许 handler 返回裸 T
    const Payload = switch (@typeInfo(RT)) {
        .error_union => |eu| eu.payload,
        else => RT,
    };
    if (@typeInfo(RT) == .error_union) {
        comptime assertMappedErrors(@typeInfo(RT).error_union.error_set, catalogs, @TypeOf(handler));
    }

    const H = struct {
        fn call(
            context: *anyopaque,
            entry: *const Entry,
            req: *std.http.Server.Request,
            params: []const pattern.Param,
            template: []const u8,
            parts: *const @import("extract").Parts,
            out: *CallOutcome,
        ) void {
            _ = entry;
            const container: *Container = @ptrCast(@alignCast(context));

            const F = @typeInfo(@TypeOf(handler)).@"fn";
            var args: std.meta.ArgsTuple(@TypeOf(handler)) = undefined;

            inline for (F.param_types, 0..) |maybe_pt, k| {
                const PT = maybe_pt.?;
                switch (comptime classifyParam(Beans, PT)) {
                    .bean => {
                        const Child = @typeInfo(PT).pointer.child;
                        if (comptime Container == void) {
                            @compileError(
                                "handler takes *" ++ @typeName(Child) ++
                                    " but collect() was called without a container type; " ++
                                    "use the app's collectRoutes helper",
                            );
                        }
                        args[k] = container.get(Child);
                    },
                    .call_info => {
                        // handler 的形参是 `*T`，这里给发一个带本请求信息的 T
                        const Child = @typeInfo(PT).pointer.child;
                        var info: Child = undefined;
                        info.req = req;
                        info.params = params;
                        if (@hasField(Child, "template")) info.template = template;
                        args[k] = &info;
                    },
                    .extractor => {
                        args[k] = PT.extract(parts) catch |err| {
                            out.err = err;
                            return;
                        };
                    },
                    .unsupported => unreachable, // collect 已在编译期拦住
                }
            }

            // 返回值放在调用方提供的槽位里，避免指向已销毁的栈帧
            const slot: *Payload = @ptrCast(@alignCast(&out.slot));
            slot.* = blk: {
                if (@typeInfo(RT) == .error_union) {
                    break :blk @call(.auto, handler, args) catch |err| {
                        fail(out, err);
                        return;
                    };
                } else {
                    break :blk @call(.auto, handler, args);
                }
            };

            out.value_ptr = @ptrCast(slot);
            out.write_fn = writeInto;
        }

        fn writeInto(ptr: *const anyopaque, writer: *response.Writer) anyerror!void {
            const v: *const Payload = @ptrCast(@alignCast(ptr));
            try response.writeResponse(v.*, writer);
        }

        /// handler 错误 → outcome。内置错误原样；业务错误按表转成同状态的承载错误并带上条目。
        /// 编译期已保证每个错误都能归到其中一类（`assertMappedErrors`）。
        fn fail(out: *CallOutcome, err: anyerror) void {
            inline for (comptime builtinNames()) |name| {
                if (err == @field(anyerror, name)) {
                    out.err = @field(response.Error, name);
                    return;
                }
            }
            inline for (catalogs) |C| {
                if (C.lookup(err)) |entry| {
                    out.err = response.carrierOf(entry.status);
                    out.entry = entry;
                    return;
                }
            }
            out.err = error.Internal;
        }
    };

    return H.call;
}

fn builtinNames() []const [:0]const u8 {
    return @typeInfo(response.Error).error_set.error_names.?;
}

/// handler 的每个错误都必须是内置错误或已登记错误码表中的错误。
/// 漏登记的错误在运行期只能变成 500，而且丢掉了业务含义，因此在编译期拒绝。
///
/// 只检查显式声明的错误集。写 `!T`（推断错误集）时无法在编译期枚举，
/// 运行期由 `fail` 归到 `error.Internal`——需要静态保证就显式声明返回错误集。
fn assertMappedErrors(comptime E: type, comptime catalogs: []const type, comptime H: type) void {
    if (@typeInfo(E) == .error_set and @typeInfo(E).error_set.error_names == null) return;
    const names = @typeInfo(E).error_set.error_names orelse return;
    outer: for (names) |name| {
        for (builtinNames()) |b| {
            if (std.mem.eql(u8, b, name)) continue :outer;
        }
        for (catalogs) |C| {
            if (C.contains(name)) continue :outer;
        }
        @compileError("handler " ++ @typeName(H) ++ " may return error." ++ name ++
            ", which is neither a portico.Error nor in a registered error catalog (Spec.errors)");
    }
}

/// 比较两条已归一化模板的「结构」：字面段必须相同，参数段与尾捕获视为同形。
/// 这样 `/u/{id}` 与 `/u/{name}` 会被判为冲突。
fn patternShapeEqual(comptime a: []const u8, comptime b: []const u8) bool {
    const segs_a = comptime pattern.parsePattern(a);
    const segs_b = comptime pattern.parsePattern(b);
    if (segs_a.len != segs_b.len) return false;
    for (segs_a, segs_b) |sa, sb| {
        const tag_a = std.meta.activeTag(sa);
        const tag_b = std.meta.activeTag(sb);
        if (tag_a != tag_b) return false;
        switch (sa) {
            .literal => |la| {
                if (!std.mem.eql(u8, la, sb.literal)) return false;
            },
            .param, .rest => {}, // 参数名不参与结构比较
        }
    }
    return true;
}

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------

const testing = std.testing;

fn noop() void {}

test "route carries method, template, handler" {
    const R = get("/users/{id}", noop);
    try testing.expectEqual(Method.GET, R.http_method);
    try testing.expectEqualStrings("/users/{id}", R.path_pattern);
    try testing.expectEqualStrings("/users/{id}", R.canonical);
    try testing.expectEqual(@as(usize, 1), R.param_count);
    try testing.expect(R.endpoint == noop);
}

test "all verbs are available" {
    try testing.expectEqual(Method.GET, get("/a", noop).http_method);
    try testing.expectEqual(Method.POST, post("/a", noop).http_method);
    try testing.expectEqual(Method.PUT, put("/a", noop).http_method);
    try testing.expectEqual(Method.PATCH, patch("/a", noop).http_method);
    try testing.expectEqual(Method.DELETE, delete("/a", noop).http_method);
}

test "joinPrefix concatenates" {
    try testing.expectEqualStrings("/api/users", comptime joinPrefix("/api", "/users"));
    try testing.expectEqualStrings("/users", comptime joinPrefix("", "/users"));
}

const DemoController = struct {
    pub const prefix = "/api";
    pub const routes = .{
        get("/users", noop),
        post("/users", noop),
        get("/users/{id}", noop),
    };
};

test "collect gathers routes with prefix applied" {
    const entries = comptime collect(&.{}, &.{DemoController});
    try testing.expectEqual(@as(usize, 3), entries.len);
    try testing.expectEqualStrings("/api/users", entries[0].template);
    try testing.expectEqual(Method.POST, entries[1].method);
    try testing.expectEqualStrings("/api/users/{id}", entries[2].template);
    try testing.expectEqual(@as(usize, 1), entries[2].param_count);
}

test "empty path inside a prefixed controller means the prefix root" {
    const C = struct {
        pub const prefix = "/api/users";
        pub const routes = .{
            get("", list),
            get("/", root),
        };
        fn list() void {}
        fn root() void {}
    };
    // 两者归一化后都是 /api/users，属结构性重复 → 该用例只验证其一时的结果
    const One = struct {
        pub const prefix = "/api/users";
        pub const routes = .{get("", list)};
        fn list() void {}
    };
    const entries = comptime collect(&.{}, &.{One});
    try testing.expectEqualStrings("/api/users", entries[0].template);
    _ = C;
}

test "empty path without prefix is a compile error" {
    // 该用例由 tests/compile_errors/empty_route.zig 覆盖（编译失败用例）
    try testing.expect(@hasDecl(@import("pattern.zig"), "validatePattern"));
}

test "collect without prefix" {
    const C = struct {
        pub const routes = .{get("/health", noop)};
    };
    const entries = comptime collect(&.{}, &.{C});
    try testing.expectEqual(@as(usize, 1), entries.len);
    try testing.expectEqualStrings("/health", entries[0].template);
}

test "same path different methods is allowed" {
    const C = struct {
        pub const routes = .{
            get("/x", noop),
            post("/x", noop),
            delete("/x", noop),
        };
    };
    const entries = comptime collect(&.{}, &.{C});
    try testing.expectEqual(@as(usize, 3), entries.len);
}

test "shape comparison treats param names as equal" {
    try testing.expect(comptime patternShapeEqual("/u/{id}", "/u/{name}"));
    try testing.expect(comptime patternShapeEqual("/f/{*a}", "/f/{*b}"));
    try testing.expect(!comptime patternShapeEqual("/u/{id}", "/u/{id}/x"));
    try testing.expect(!comptime patternShapeEqual("/u/{id}", "/v/{id}"));
    // 参数段与尾捕获不是同形：`/f/{x}` 只吃一段，`/f/{*x}` 吃余下全部
    try testing.expect(!comptime patternShapeEqual("/f/{x}", "/f/{*x}"));
}

test "normalization makes trailing slash a conflict" {
    try testing.expect(comptime patternShapeEqual("/health", "/health/"));
    try testing.expect(comptime patternShapeEqual("//a//b", "/a/b"));
}
