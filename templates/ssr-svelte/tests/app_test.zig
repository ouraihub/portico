const std = @import("std");
const portico = @import("portico");
const App = @import("app").App;
const testing = std.testing;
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
