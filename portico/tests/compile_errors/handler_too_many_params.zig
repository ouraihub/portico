// expect-error: parameters
const std = @import("std");
const app = @import("app");

const B = struct {};
fn handler(
    a: *B,
    b: *B,
    c: *B,
    d: *B,
    e: *B,
    f: *B,
    g: *B,
    h: *B,
    i: *B,
) void {
    _ = .{ a, b, c, d, e, f, g, h, i };
}
const Ctrl = struct {
    pub const routes = .{@import("router").declaration.get("/x", handler)};
};

pub fn main() void {
    _ = app.collectRoutes(.{ .beans = &.{B} }, &.{Ctrl});
}
