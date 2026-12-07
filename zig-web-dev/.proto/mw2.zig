const std = @import("std");

pub const Err = error{BadRequest, Rejected};

pub const Context = struct {
    trace: [32]u8 = @splat(0),
    len: usize = 0,
    aborted: bool = false,
};

/// Next 就是一个「继续往下走」的函数指针；编译期展开时每个位置一个实例。
pub const Next = *const fn (*Context) Err!void;

/// 中间件形状：around(ctx, next)
/// 用户中间件签名：pub fn around(ctx: *Context, next: web.Next) web.Error!void

const Mw1 = struct {
    fn around(ctx: *Context, next: Next) Err!void {
        ctx.trace[ctx.len] = 'A';
        ctx.len += 1;
        try next(ctx);
        ctx.trace[ctx.len] = 'a';
        ctx.len += 1;
    }
};

const Mw2 = struct {
    fn around(ctx: *Context, next: Next) Err!void {
        ctx.trace[ctx.len] = 'B';
        ctx.len += 1;
        try next(ctx);
        ctx.trace[ctx.len] = 'b';
        ctx.len += 1;
    }
};

const MwReject = struct {
    fn around(ctx: *Context, next: Next) Err!void {
        _ = next;
        ctx.aborted = true;
        return error.Rejected;
    }
};

fn handler(ctx: *Context) Err!void {
    ctx.trace[ctx.len] = 'H';
    ctx.len += 1;
}

/// 编译期展开：无函数指针表、无运行期分配
fn Node(comptime Mws: []const type, comptime i: usize) type {
    return struct {
        fn run(ctx: *Context) Err!void {
            if (i == Mws.len) return handler(ctx);
            return Mws[i].around(ctx, Node(Mws, i + 1).run);
        }
    };
}

fn buildChain(comptime Mws: []const type) type {
    return struct {
        pub fn run(ctx: *Context) Err!void {
            return Node(Mws, 0).run(ctx);
        }
    };
}

test "middleware order: outer before, inner after" {
    const C = buildChain(&.{ Mw1, Mw2 });
    var ctx: Context = .{};
    try C.run(&ctx);
    try std.testing.expectEqualStrings("ABHba", ctx.trace[0..ctx.len]);
}

test "short circuit stops the chain" {
    const C = buildChain(&.{ Mw1, MwReject });
    var ctx: Context = .{};
    try std.testing.expectError(error.Rejected, C.run(&ctx));
    try std.testing.expect(ctx.aborted);
    try std.testing.expectEqualStrings("A", ctx.trace[0..ctx.len]);
}

test "empty chain goes straight to handler" {
    const C = buildChain(&.{});
    var ctx: Context = .{};
    try C.run(&ctx);
    try std.testing.expectEqualStrings("H", ctx.trace[0..ctx.len]);
}
