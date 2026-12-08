// expect-error: only one body extractor allowed
const std = @import("std");
const app = @import("app");
const portico_types = @import("extract");

const T = struct { name: []const u8 };
fn handler(a: portico_types.Json(T), b: portico_types.Form(T)) void {
    _ = a;
    _ = b;
}
const Ctrl = struct {
    pub const routes = .{@import("router").declaration.get("/x", handler)};
};

pub fn main() void {
    _ = app.collectRoutes(.{ .beans = &.{} }, &.{Ctrl});
}
