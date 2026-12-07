const context = @import("context.zig");

pub const Error = context.Error;
pub const Context = context.Context;
pub const Next = context.Next;

pub fn Chain(comptime Mws: []const type, comptime Leaf: type) type {
    return struct {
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
        pub const len = Mws.len;
    };
}
