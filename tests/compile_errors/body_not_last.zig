// expect-error: body extractor must be last
const std = @import("std");
const app = @import("app");
const portico_types = @import("extract");

const T = struct { name: []const u8 };
fn handler(body: portico_types.Json(T), q: portico_types.Query(struct { a: u32 = 1 })) void {
    _ = body;
    _ = q;
}
const Ctrl = struct {
    pub const routes = .{@import("router").declaration.get("/x", handler)};
};

pub fn main() void {
    _ = app.collectRoutes(.{ .beans = &.{} }, &.{Ctrl});
}
