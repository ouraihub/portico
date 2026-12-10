const std = @import("std");
const portico = @import("portico");
const app = @import("app");
const testing = std.testing;

test "embedded pages and chunks stay separate from API and missing routes" {
    var fixture: portico.testing.TestApp(app.App) = undefined;
    try fixture.init(testing.allocator, .{}, .{});
    defer fixture.deinit();
    var home = try fixture.client.get("/");
    defer home.deinit();
    var deep = try fixture.client.get("/workbench/details");
    defer deep.deinit();
    try testing.expectEqual(@as(u16, 200), home.status);
    try testing.expectEqual(@as(u16, 200), deep.status);
    try testing.expectEqualStrings(home.body, deep.body);
    try testing.expectEqualStrings("no-store", deep.header("cache-control").?);

    var linked_chunks: usize = 0;
    for (app.chunks) |chunk| {
        var asset = try fixture.client.get(chunk.path);
        defer asset.deinit();
        try testing.expectEqual(@as(u16, 200), asset.status);
        try testing.expectEqualStrings(chunk.mime, asset.header("content-type").?);
        try testing.expectEqualStrings(chunk.cache_control, asset.header("cache-control").?);
        try testing.expectEqualStrings(chunk.bytes, asset.body);
        if (std.mem.find(u8, home.body, chunk.path) != null) linked_chunks += 1;
    }
    try testing.expect(linked_chunks > 1);
    try testing.expect(std.mem.find(u8, home.body, "src=\"/bridge.js\"") != null);
    try testing.expect(std.mem.find(u8, home.body, "script-src 'self' 'sha256-") != null);
    try testing.expect(std.mem.find(u8, home.body, "connect-src 'none'") != null);
    try testing.expect(std.mem.find(u8, home.body, "'unsafe-inline'") == null);

    var health = try fixture.client.get("/api/health");
    defer health.deinit();
    try testing.expectEqualStrings("no-store", health.header("cache-control").?);
    try testing.expectEqualStrings("{\"status\":\"ok\"}", health.body);
    for ([_][]const u8{ "/api", "/api/absent", "/_app/immutable/chunks/absent.js", "/unregistered" }) |path| {
        var res = try fixture.client.get(path);
        defer res.deinit();
        try testing.expectEqual(@as(u16, 404), res.status);
    }
    var wrong_method = try fixture.client.post("/workbench/details", "{}");
    defer wrong_method.deinit();
    try testing.expectEqual(@as(u16, 405), wrong_method.status);
}

test "asset response borrows its embedded bytes" {
    const chunk = app.chunks[0];
    const Handler = portico.EmbeddedWithCache(chunk.mime, chunk.bytes, chunk.cache_control);
    var writer: portico.ResponseWriter = .init(testing.allocator);
    defer writer.deinit();
    try Handler.serve().write(&writer);
    try testing.expect(writer.bytes().ptr == chunk.bytes.ptr);
    try testing.expectEqual(@as(usize, 0), writer.body.capacity);
}
