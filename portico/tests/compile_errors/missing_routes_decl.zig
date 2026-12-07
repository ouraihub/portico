// expect-error: must declare
const std = @import("std");
const router = @import("router");

const Ctrl = struct {};

comptime {
    _ = router.declaration.collect(&.{}, &.{Ctrl});
}
