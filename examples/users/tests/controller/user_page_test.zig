const std = @import("std");
const portico = @import("portico");
const users = @import("users_application");
const testing = std.testing;
const Fixture = portico.testing.TestApp(users.App);
const headers: []const [2][]const u8 = &.{
    .{ "origin", "http://test" },
    .{ "sec-fetch-site", "same-origin" },
    .{ "content-type", "application/x-www-form-urlencoded" },
};
const registration = "name=%E5%BC%A0%E4%B8%89+%26+Co&email=zhang%2Btest%40example.com&password=demo-password";

fn setup(t: *Fixture, cfg: users.AppConfig) !void {
    try t.init(testing.allocator, users.serverOptions(cfg), cfg);
}

fn expectText(body: []const u8, text: []const u8) !void {
    try testing.expect(std.mem.indexOf(u8, body, text) != null);
}

fn post(t: *Fixture, path: []const u8, body: []const u8) !portico.testing.Response {
    return t.client.send(.{ .method = .POST, .path = path, .headers = headers, .body = body });
}

fn expectRedirect(res: portico.testing.Response, path: []const u8) !void {
    try testing.expectEqual(@as(u16, 303), res.status);
    try testing.expectEqualStrings("no-store", res.header("cache-control") orelse "");
    try testing.expectEqualStrings(path, res.header("location") orelse "");
    try testing.expectEqualStrings("", res.body);
}

test "registration redirects on success and reports duplicate email inline" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var created = try post(&t, "/users", registration);
    defer created.deinit();
    try expectRedirect(created, "/users?result=registered");
    var list = try t.client.get(created.header("location").?);
    defer list.deinit();
    try expectText(list.body, "用户已注册");
    try expectText(list.body, "<td>张三 &amp; Co</td><td>zhang+test@example.com</td>");

    var duplicate = try post(&t, "/users", registration);
    defer duplicate.deinit();
    try testing.expectEqual(@as(u16, 409), duplicate.status);
    try expectText(duplicate.body, "aria-describedby=\"email-error\"");
    try expectText(duplicate.body, "邮箱已注册");
    try expectText(duplicate.body, "共 1 位用户");
}

test "registration renders field errors without echoing the password" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var invalid = try post(&t, "/users", "name=%22%3C%26&email=not-email&password=secret");
    defer invalid.deinit();
    try testing.expectEqual(@as(u16, 422), invalid.status);
    try testing.expectEqualStrings("text/html; charset=utf-8", invalid.header("content-type").?);
    try testing.expectEqualStrings("no-store", invalid.header("cache-control").?);
    try expectText(invalid.body, "value=\"&quot;&lt;&amp;\"");
    try expectText(invalid.body, "aria-describedby=\"email-error\"");
    try expectText(invalid.body, "aria-describedby=\"password-error\"");
    try testing.expect(std.mem.indexOf(u8, invalid.body, "secret") == null);
    try expectText(invalid.body, "暂无用户");
}

test "missing fields keep application validation after form migration" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();
    var invalid = try post(&t, "/users", "name=partial");
    defer invalid.deinit();
    try testing.expectEqual(@as(u16, 422), invalid.status);
    try expectText(invalid.body, "aria-describedby=\"email-error\"");
    try expectText(invalid.body, "aria-describedby=\"password-error\"");
}

test "page writes enforce origin and reject invalid form encoding" {
    var t: Fixture = undefined;
    try setup(&t, .{ .limits = .{ .body_bytes = 128 } });
    defer t.deinit();

    for ([_][]const u8{ "", "http://other.test", "null", "https://test" }) |origin| {
        var res = try t.client.send(.{
            .method = .POST,
            .path = "/users",
            .headers = &.{ .{ "origin", origin }, headers[2] },
            .body = registration,
        });
        defer res.deinit();
        try testing.expectEqual(@as(u16, 403), res.status);
    }
    var missing_origin = try t.client.send(.{
        .method = .POST,
        .path = "/users",
        .headers = &.{headers[2]},
        .body = registration,
    });
    defer missing_origin.deinit();
    try testing.expectEqual(@as(u16, 403), missing_origin.status);

    for ([_][]const u8{ "name=%", "name=%GG", "name=%FF", "name=a&%6Eame=b" }) |body| {
        var malformed = try post(&t, "/users", body);
        defer malformed.deinit();
        try testing.expectEqual(@as(u16, 400), malformed.status);
    }
    var json = try t.client.send(.{
        .method = .POST,
        .path = "/users",
        .headers = &.{ headers[0], .{ "content-type", "application/json" } },
        .body = "{}",
    });
    defer json.deinit();
    try testing.expectEqual(@as(u16, 415), json.status);
    const oversized: [129]u8 = @splat('a');
    var large = try post(&t, "/users", &oversized);
    defer large.deinit();
    try testing.expectEqual(@as(u16, 413), large.status);
}

test "confirmation GET is read-only; same-origin POST deletes and redirects" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var created = try post(&t, "/users", registration);
    defer created.deinit();
    try testing.expectEqual(@as(u16, 303), created.status);
    const action = "/users/1/delete?page=1&page_size=1";
    var confirm = try t.client.get(action);
    defer confirm.deinit();
    try testing.expectEqual(@as(u16, 200), confirm.status);
    try expectText(confirm.body, "<strong>张三 &amp; Co</strong>");
    try expectText(confirm.body, "href=\"/users?page=1&amp;page_size=1#delete-1\"");
    try expectText(confirm.body, "action=\"/users/1/delete?page=1&amp;page_size=1\"");

    var blocked = try t.client.send(.{ .method = .POST, .path = action });
    defer blocked.deinit();
    try testing.expectEqual(@as(u16, 403), blocked.status);
    var before = try t.client.get("/api/users/1");
    defer before.deinit();
    try testing.expectEqual(@as(u16, 200), before.status);

    var deleted = try post(&t, action, "");
    defer deleted.deinit();
    try expectRedirect(deleted, "/users?page=1&page_size=1&result=deleted");
    var list = try t.client.get(deleted.header("location").?);
    defer list.deinit();
    try expectText(list.body, "用户已删除");
    try expectText(list.body, "暂无用户");

    var stale = try post(&t, action, "");
    defer stale.deinit();
    try testing.expectEqual(@as(u16, 404), stale.status);
    try expectText(stale.body, "用户已不存在");
    try testing.expect(std.mem.indexOf(u8, stale.body, "type=\"submit\"") == null);
}
