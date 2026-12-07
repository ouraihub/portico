// expect-error: InvalidParamName
const std = @import("std");
const router = @import("router");

fn handler() void {}

comptime {
    _ = router.declaration.get("/users/{1abc}", handler);
}
