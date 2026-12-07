// expect-error: duplicate route
const std = @import("std");
const router = @import("router");

fn a() void {}
fn b() void {}

const Ctrl = struct {
    pub const routes = .{
        router.declaration.get("/x", a),
        router.declaration.get("/x", b),
    };
};

comptime {
    _ = router.declaration.collect(&.{}, &.{Ctrl});
}
