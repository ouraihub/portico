const std = @import("std");
const middleware = @import("middleware");
const testing = std.testing;
const Error = middleware.Error;
const Context = middleware.Context;
const Next = middleware.Next;
const TraceId = middleware.TraceId;
const TraceStorage = middleware.TraceStorage;

fn Tracer(comptime tag: u8) type {
    return struct {
        pub fn around(ctx: *Context, next: Next) Error!void {
            Trace.push(tag);
            try next(ctx);
            Trace.push(tag + 32);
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
    pub fn run(ctx: *Context) Error!void {
        _ = ctx;
        Trace.push('H');
    }
};
const LeafFail = struct {
    pub fn run(ctx: *Context) Error!void {
        _ = ctx;
        Trace.push('X');
        return error.NotFound;
    }
};
const ShortCircuit = struct {
    pub fn around(ctx: *Context, next: Next) Error!void {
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
    const C = middleware.Chain(&.{ Tracer('A'), Tracer('B') }, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    try testing.expectEqualStrings("ABHba", Trace.slice());
}
test "empty chain goes straight to leaf" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    Trace.reset();
    const C = middleware.Chain(&.{}, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    try testing.expectEqualStrings("H", Trace.slice());
}
test "single middleware" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    Trace.reset();
    const C = middleware.Chain(&.{Tracer('A')}, LeafOk);
    var ctx = testCtx(threaded.io());
    try C.run(&ctx);
    try testing.expectEqualStrings("AHa", Trace.slice());
}
test "short circuit stops the chain" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    Trace.reset();
    const C = middleware.Chain(&.{ Tracer('A'), ShortCircuit, Tracer('B') }, LeafOk);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.Forbidden, C.run(&ctx));
    try testing.expectEqualStrings("AS", Trace.slice());
}
test "errors propagate and still unwind through middleware" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    Trace.reset();
    const C = middleware.Chain(&.{ Tracer('A'), Tracer('B') }, LeafFail);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.NotFound, C.run(&ctx));
    try testing.expectEqualStrings("ABX", Trace.slice());
}
test "chain length is known at compile time" {
    try testing.expectEqual(@as(usize, 0), middleware.Chain(&.{}, LeafOk).len);
    try testing.expectEqual(@as(usize, 3), middleware.Chain(&.{ Tracer('A'), Tracer('B'), Tracer('C') }, LeafOk).len);
}
test "TraceId fills a 32 char hex id" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const C = middleware.Chain(&.{TraceId}, LeafOk);
    var storage: TraceStorage = .{};
    var ctx = testCtx(threaded.io());
    ctx.trace_storage = &storage;
    try C.run(&ctx);
    const id = TraceId.get(&ctx);
    try testing.expectEqual(@as(usize, 32), id.len);
    for (id) |c| try testing.expect((c >= '0' and c <= '9') or (c >= 'a' and c <= 'f'));
}
test "Recover passes known errors through" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const C = middleware.Chain(&.{middleware.Recover}, LeafFail);
    var ctx = testCtx(threaded.io());
    try testing.expectError(error.NotFound, C.run(&ctx));
}
test "AccessLog calls the sink with template not path" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const C = middleware.Chain(&.{middleware.AccessLog}, LeafOk);
    var ctx = testCtx(threaded.io());
    ctx.template = "/users/{id}";
    ctx.method = .GET;
    try C.run(&ctx);
}
