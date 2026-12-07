// expect-error: RestNotLast
const std = @import("std");
const router = @import("router");

fn handler() void {}

comptime {
    _ = router.declaration.get("/files/{*path}/tail", handler);
}
