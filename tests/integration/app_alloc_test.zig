//! 用生产 Dispatch 路径验证小请求在 arena 预热后不访问底层分配器。
const std = @import("std");
const portico = @import("portico");
const testing = std.testing;

const Ctrl = struct {
    pub const routes = .{portico.get("/items/{id}", get)};
    fn get(id: portico.Path(u32)) portico.json(struct { id: u32 }) {
        return .{ .value = .{ .id = id.value } };
    }
};
const spec: portico.Spec = .{ .middleware = &.{portico.mw.TraceId} };
const App = portico.App(spec, portico.collectRoutes(spec, &.{Ctrl}));

test "warm arena serves JSON requests without backing allocations" {
    var backing = testing.FailingAllocator.init(testing.allocator, .{});
    var fixture: portico.testing.TestApp(App) = undefined;
    try fixture.init(backing.allocator(), .{}, .{});
    defer fixture.deinit();
    var arena: std.heap.ArenaAllocator = .init(backing.allocator());
    defer arena.deinit();

    const request = "GET /items/7 HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n";
    for (0..3) |_| {
        const raw = try fixture.app.handleRaw(arena.allocator(), request);
        try testing.expect(std.mem.endsWith(u8, raw, "{\"id\":7}"));
        try testing.expect(arena.reset(.{ .retain_with_limit = 64 * 1024 }));
    }

    backing.fail_index = backing.alloc_index;
    backing.resize_fail_index = backing.resize_index;
    for (0..64) |_| {
        const raw = try fixture.app.handleRaw(arena.allocator(), request);
        try testing.expect(std.mem.startsWith(u8, raw, "HTTP/1.1 200 OK\r\n"));
        try testing.expect(std.mem.endsWith(u8, raw, "{\"id\":7}"));
        try testing.expect(arena.reset(.{ .retain_with_limit = 64 * 1024 }));
    }
    try testing.expect(!backing.has_induced_failure);
}
