// expect-error: UnclosedBrace
const std = @import("std");
const router = @import("router");

fn handler() void {}

comptime {
    _ = router.declaration.get("/users/{id", handler);
}
