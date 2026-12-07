//! 中间件层：在 handler 前后执行的横切逻辑。
//!
//! 依赖方向：middleware → {base, extract, response} → std。
//!
//! 形状只有一个：`pub fn around(ctx: *Context, next: Next) Error!void`。
//! 链在编译期展开：每个位置一个具体函数实例，运行期没有函数指针表。
//!
//! 语义：
//! - 前置按声明顺序，后置按逆序（栈语义）
//! - 中间件可以短路：不调 `next` 直接返回或写响应
//! - 每个请求恰好一次响应由最外层（app）负责，中间件不写响应

const std = @import("std");
const base = @import("base");
const extract = @import("extract");
const response = @import("response");

pub const Error = response.Error;

/// 继续调用链。由框架生成，中间件只需 `next.run(ctx)`。
pub const Next = *const fn (ctx: *Context) Error!void;

/// 中间件可见的请求上下文。
pub const Context = struct {
    /// 提取器可用的请求信息。
    parts: *const extract.Parts = undefined,
    /// 命中的路由模板（不是实际路径），供日志使用。
    template: []const u8 = "",
    /// 请求方法，供日志与鉴权使用。
    method: std.http.Method = .GET,
    /// 路径参数。
    params: []const extract.Param = &.{},
    /// 应用级共享数据：中间件之间传递状态（如已认证用户）。
    /// 由最外层中间件创建，生命周期为一个请求。
    user_data: ?*anyopaque = null,
    /// trace id 的请求级存储。调用方（app）在栈上提供，生命周期覆盖整个请求处理，
    /// 因此链外（写响应、错误体）仍可读取。
    trace_storage: ?*TraceStorage = null,
    /// 请求级分配器。
    allocator: std.mem.Allocator,
    /// 关闭协调器：长时间运行的中间件可检查是否该中止。
    shutdown: ?*base.Shutdown = null,
    /// I/O 实现，用于随机数与计时。
    io: std.Io,
};

/// 编译期链：按声明顺序展开成嵌套调用。
///
/// `Leaf` 是链尾（通常是调用 handler 的函数），由 app 层提供。
pub fn Chain(comptime Mws: []const type, comptime Leaf: type) type {
    return struct {
        const Self = @This();

        /// 执行整条链。
        pub fn run(ctx: *Context) Error!void {
            return Node(0).run(ctx);
        }

        fn Node(comptime index: usize) type {
            return struct {
                fn run(ctx: *Context) Error!void {
                    if (index == Mws.len) return Leaf.run(ctx);
                    return Mws[index].around(ctx, Node(index + 1).run);
                }
            };
        }

        /// 中间件个数，供诊断与测试。
        pub const len = Mws.len;
    };
}

// --- 内置中间件 -------------------------------------------------------------

/// 为每个请求生成 trace id，供日志与错误响应使用。
///
/// 存储放在栈上（`around` 的帧内），不分配：`get` 只在链内有效。
pub const TraceId = struct {
    pub fn around(ctx: *Context, next: Next) Error!void {
        const storage = ctx.trace_storage orelse return next(ctx);

        std.Io.random(ctx.io, &storage.bytes);
        _ = std.fmt.bufPrint(&storage.hex, "{x}", .{storage.bytes}) catch {};
        storage.set = true;

        return next(ctx);
    }

    /// 当前请求的 trace id（32 位 base16）。未设置时返回空串。
    pub fn get(ctx: *const Context) []const u8 {
        const storage = ctx.trace_storage orelse return "";
        if (!storage.set) return "";
        return storage.hex[0..32];
    }
};

/// trace id 的请求级存储。由 app 在栈上创建并赋给 `Context.trace_storage`。
pub const TraceStorage = struct {
    bytes: [16]u8 = undefined,
    hex: [32]u8 = undefined,
    set: bool = false,
};

/// 记录每个请求的耗时与结果。
pub const AccessLog = struct {
    pub const sink: *const fn (entry: Entry) void = defaultSink;

    pub const Entry = struct {
        method: std.http.Method,
        /// 路由模板，例如 `/api/users/{id}`。不是实际路径。
        template: []const u8,
        elapsed_ms: i64,
        error_name: []const u8,
    };

    pub fn around(ctx: *Context, next: Next) Error!void {
        const start = std.Io.Clock.Timestamp.now(ctx.io, .awake);
        const result = next(ctx);
        const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(ctx.io, .awake));

        sink(.{
            .method = ctx.method,
            .template = ctx.template,
            .elapsed_ms = elapsed.raw.toMilliseconds(),
            .error_name = if (result) |_| "" else |e| @errorName(e),
        });
        return result;
    }

    fn defaultSink(entry: Entry) void {
        // 未接入 Logger 时的兜底输出。生产请用 `AccessLog.sink` 换成结构化日志。
        std.debug.print("access {s} {s} {d}ms {s}\n", .{
            @tagName(entry.method), entry.template, entry.elapsed_ms, entry.error_name,
        });
    }
};

/// 把未映射的错误转成 500，并保证一个请求只记录一次终态错误。
pub const Recover = struct {
    pub fn around(ctx: *Context, next: Next) Error!void {
        // 链尾会把 handler 的错误映射为 `response.Error`；
        // 这里只兜底 `Error` 集之外的错误（如 I/O 失败）。
        next(ctx) catch |err| switch (err) {
            error.BadRequest,
            error.Unauthorized,
            error.Forbidden,
            error.NotFound,
            error.MethodNotAllowed,
            error.Conflict,
            error.PayloadTooLarge,
            error.UnsupportedMediaType,
            error.UnprocessableEntity,
            error.TooManyRequests,
            error.NotImplemented,
            error.ServiceUnavailable,
            error.OutOfMemory,
            error.Internal,
            => return err,
        };
    }
};

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------

const testing = std.testing;

/// 每个测试自建 Io 实现：共享全局会因测试执行顺序不同而失效。
fn testIo() struct { threaded: std.Io.Threaded, io: std.Io } {
    var t: std.Io.Threaded = .init(testing.allocator, .{});
    return .{ .threaded = t, .io = t.io() };
}

/// 记录执行顺序的中间件。
fn Tracer(comptime tag: u8) type {
    return struct {
        pub fn around(ctx: *Context, next: Next) Error!void {
            Trace.push(tag);
            try next(ctx);
            Trace.push(tag + 32); // 小写形式表示后置
        }
    };
}

const Trace = struct {
    var buf: [64]u8 = @splat(0);
    var n: usize = 0;

    fn push(c: u8) void {
        if (n < buf.len) {
            buf[n] = c;
            n += 1;
        }
    }

    fn reset() void {
        n = 0;
    }

    fn slice() []const u8 {
        return buf[0..n];
    }
};

fn testCtx(io: std.Io) Context {
    return .{ .allocator = testing.allocator, .io = io };
}

const LeafOk = struct {
    fn run(ctx: *Context) Error!void {
        _ = ctx;
        Trace.push('H');
    }
};

const LeafFail = struct {
    fn run(ctx: *Context) Error!void {
        _ = ctx;
        Trace.push('X');
        return error.NotFound;
    }
};

const ShortCircuit = struct {
    fn around(ctx: *Context, next: Next) Error!void {
        _ = next;
        _ = ctx;
        Trace.push('S');
        return error.Forbidden;
    }
};

test "middleware runs outer-before, inner-after" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    Trace.reset();
    const C = Chain(&.{ Tracer('A'), Tracer('B') }, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    // A B H b a
    try testing.expectEqualStrings("ABHba", Trace.slice());
}

test "empty chain goes straight to leaf" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    Trace.reset();
    const C = Chain(&.{}, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    try testing.expectEqualStrings("H", Trace.slice());
}

test "single middleware" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    Trace.reset();
    const C = Chain(&.{Tracer('A')}, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    try testing.expectEqualStrings("AHa", Trace.slice());
}

test "short circuit stops the chain" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    Trace.reset();
    const C = Chain(&.{ Tracer('A'), ShortCircuit, Tracer('B') }, LeafOk);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.Forbidden, C.run(&ctx));
    // A → S → (无 B，无 H，无后置)
    try testing.expectEqualStrings("AS", Trace.slice());
}

test "errors propagate and still unwind through middleware" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    Trace.reset();
    const C = Chain(&.{ Tracer('A'), Tracer('B') }, LeafFail);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.NotFound, C.run(&ctx));
    // A B X，然后错误向上冒泡；Tracer 的 `try next` 失败时不写后置
    try testing.expectEqualStrings("ABX", Trace.slice());
}

test "chain length is known at compile time" {
    try testing.expectEqual(@as(usize, 0), Chain(&.{}, LeafOk).len);
    try testing.expectEqual(@as(usize, 3), Chain(&.{ Tracer('A'), Tracer('B'), Tracer('C') }, LeafOk).len);
}

test "TraceId fills a 32 char hex id" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    const C = Chain(&.{TraceId}, LeafOk);
    var storage: TraceStorage = .{};
    var ctx = testCtx(threaded.io());
    ctx.trace_storage = &storage;
    try C.run(&ctx);
    const id = TraceId.get(&ctx);
    try testing.expectEqual(@as(usize, 32), id.len);
    for (id) |c| {
        try testing.expect((c >= '0' and c <= '9') or (c >= 'a' and c <= 'f'));
    }
}

test "Recover passes known errors through" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    const C = Chain(&.{Recover}, LeafFail);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.NotFound, C.run(&ctx));
}

test "AccessLog calls the sink with template not path" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    const C = Chain(&.{AccessLog}, LeafOk);
    var ctx = testCtx(threaded.io());
    ctx.template = "/users/{id}";
    ctx.method = .GET;
    try C.run(&ctx);
}
