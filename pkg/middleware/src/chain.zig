const context = @import("context.zig");

pub const Error = context.Error;
pub const Context = context.Context;
pub const Next = context.Next;

pub fn Chain(comptime Mws: []const type, comptime Leaf: type) type {
    return struct {
        pub fn run(ctx: *Context) Error!void {
            const previous_step = ctx.chain_step;
            defer ctx.chain_step = previous_step;
            ctx.chain_step = 0;
            return Node(0).run(ctx);
        }
        fn Node(comptime index: usize) type {
            return struct {
                fn run(ctx: *Context) Error!void {
                    if (ctx.chain_step != index) return error.Internal;
                    ctx.chain_step = index + 1;
                    if (index == Mws.len) return Leaf.run(ctx);
                    return Mws[index].around(ctx, Node(index + 1).run);
                }
            };
        }
        pub const len = Mws.len;
    };
}
