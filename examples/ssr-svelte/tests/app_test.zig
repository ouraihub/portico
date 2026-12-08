const std = @import("std");
const portico = @import("portico");
const App = @import("app").App;
const testing = std.testing;
const chunks = @import("gallery_chunks").chunks;
const form_headers: []const [2][]const u8 = &.{.{ "content-type", "application/x-www-form-urlencoded" }};

test "native POST redirects to a GET that renders the selected density" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();

    for ([_][]const u8{ "default", "compact" }) |choice| {
        var body_buf: [32]u8 = undefined;
        const body = try std.fmt.bufPrint(&body_buf, "density={s}", .{choice});
        var res = try app.client.send(.{ .method = .POST, .path = "/preview", .headers = form_headers, .body = body });
        defer res.deinit();
        try testing.expectEqual(@as(u16, 303), res.status);
        try testing.expectEqualStrings("", res.body);
        const next = res.header("location") orelse return error.MissingLocation;
        try testing.expectEqualStrings(if (std.mem.eql(u8, choice, "compact")) "/preview?density=compact" else "/preview?density=default", next);
        var page = try app.client.get(next);
        defer page.deinit();
        try testing.expectEqual(@as(u16, 200), page.status);
        try testing.expectEqualStrings("text/html; charset=utf-8", page.header("content-type") orelse "");
        var attribute_buf: [64]u8 = undefined;
        const attribute = try std.fmt.bufPrint(&attribute_buf, "value=\"{s}\" selected", .{choice});
        try testing.expect(std.mem.indexOf(u8, page.body, attribute) != null);
    }

    var invalid = try app.client.send(.{ .method = .POST, .path = "/preview", .headers = form_headers, .body = "density=%2F%2Fother.test" });
    defer invalid.deinit();
    try testing.expectEqual(@as(u16, 400), invalid.status);
    try testing.expect(invalid.header("location") == null);
}

test "JSON sibling and same-origin assets retain their own content types" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();

    var json = try app.client.get("/preview.json?density=compact");
    defer json.deinit();
    try testing.expectEqual(@as(u16, 200), json.status);
    try testing.expectEqualStrings("application/json", json.header("content-type") orelse "");
    try testing.expectEqualStrings("{\"density\":\"compact\"}", json.body);

    const Asset = struct { path: []const u8, mime: []const u8 };
    for ([_]Asset{
        .{ .path = "/assets/app.css", .mime = "text/css; charset=utf-8" },
        .{ .path = "/assets/tokens.css", .mime = "text/css; charset=utf-8" },
        .{ .path = "/assets/app.js", .mime = "text/javascript; charset=utf-8" },
        .{ .path = "/assets/licenses.txt", .mime = "text/plain; charset=utf-8" },
    }) |asset| {
        var res = try app.client.get(asset.path);
        defer res.deinit();
        try testing.expectEqual(@as(u16, 200), res.status);
        try testing.expectEqualStrings(asset.mime, res.header("content-type") orelse "");
        try testing.expectEqualStrings("no-cache", res.header("cache-control") orelse "");
        try testing.expect(res.body.len != 0);
    }
}

test "hashed gallery modules are served and unknown files return 404" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();

    const name = chunks.keys()[0];
    const path = try std.fmt.allocPrint(testing.allocator, "/assets/chunks/{s}", .{name});
    defer testing.allocator.free(path);
    var chunk = try app.client.get(path);
    defer chunk.deinit();
    try testing.expectEqual(@as(u16, 200), chunk.status);
    try testing.expectEqualStrings("text/javascript; charset=utf-8", chunk.header("content-type") orelse "");
    try testing.expectEqualStrings("public, max-age=31536000, immutable", chunk.header("cache-control") orelse "");
    try testing.expectEqualStrings(chunks.get(name).?, chunk.body);

    var missing = try app.client.get("/assets/chunks/unknown.js");
    defer missing.deinit();
    try testing.expectEqual(@as(u16, 404), missing.status);
}

test "dashboard and component catalog can be reached without running scripts" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();

    var dashboard = try app.client.get("/workbench");
    defer dashboard.deinit();
    try testing.expectEqual(@as(u16, 200), dashboard.status);
    try testing.expectEqualStrings("text/html; charset=utf-8", dashboard.header("content-type") orelse "");
    try testing.expect(std.mem.indexOf(u8, dashboard.body, "href=\"/components\"") != null);

    var catalog = try app.client.get("/components");
    defer catalog.deinit();
    try testing.expectEqual(@as(u16, 200), catalog.status);
    try testing.expectEqualStrings("text/html; charset=utf-8", catalog.header("content-type") orelse "");
    try testing.expect(std.mem.indexOf(u8, catalog.body, "https://www.shadcn-svelte.com/docs/components/trace") != null);
    try testing.expect(std.mem.indexOf(u8, catalog.body, "pnpm dlx shadcn-svelte@1.8.2 add button calendar popover") != null);
    try testing.expectEqual(@as(usize, 66), std.mem.count(u8, catalog.body, "官方用法与依赖"));
}
