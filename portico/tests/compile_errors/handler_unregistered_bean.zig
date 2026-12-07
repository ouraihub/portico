// expect-error: unsupported handler parameter
const std = @import("std");
const app = @import("app");

const NotABean = struct {};
fn handler(x: *NotABean) void {
    _ = x;
}
const Ctrl = struct {
    pub const routes = .{@import("router").declaration.get("/x", handler)};
};

pub fn main() void {
    _ = app.collectRoutes(.{ .beans = &.{} }, &.{Ctrl});
}
