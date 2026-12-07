// expect-error: duplicate route
const std = @import("std");
const router = @import("router");

fn a() void {}
fn b() void {}

const Ctrl = struct {
    pub const routes = .{
        router.declaration.get("/u/{id}", a),
        router.declaration.get("/u/{name}", b),
    };
};

comptime {
    _ = router.declaration.collect(&.{}, &.{Ctrl});
}
