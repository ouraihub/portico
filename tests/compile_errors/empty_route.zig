// expect-error: empty path and no prefix
const std = @import("std");
const router = @import("router");

fn handler() void {}

const Ctrl = struct {
    pub const routes = .{router.declaration.get("", handler)};
};

comptime {
    _ = router.declaration.collect(&.{}, &.{Ctrl});
}
