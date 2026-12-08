//! 用 `portico.testing.TestApp` 在内存中验证 HTTP 状态、响应体、错误码和响应头。
//! 业务规则与存储语义分别在 tests/service、tests/dao 里测。
const std = @import("std");
const portico = @import("portico");
const users = @import("users_application");

const testing = std.testing;
const Fixture = portico.testing.TestApp(users.App);

fn setup(t: *Fixture, cfg: users.AppConfig) !void {
    try t.init(testing.allocator, users.serverOptions(cfg), cfg);
}

const ann = "{\"name\":\"ann\",\"email\":\"ann@example.com\",\"password\":\"correct horse\"}";
const bob = "{\"name\":\"bob\",\"email\":\"bob@example.com\",\"password\":\"12345678\"}";

fn expectStatus(res: portico.testing.Response, expected: u16) !void {
    if (res.status != expected) {
        std.debug.print("status {d}, body: {s}\n", .{ res.status, res.body });
        return error.TestUnexpectedStatus;
    }
}

fn expectCode(res: portico.testing.Response, code: u32) !void {
    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqual(@as(i64, code), parsed.value.object.get("code").?.integer);
}

fn expectValidationField(res: portico.testing.Response, field: []const u8) !void {
    var parsed = try res.json();
    defer parsed.deinit();
    const errors = parsed.value.object.get("errors") orelse return error.TestNoFieldErrors;
    for (errors.array.items) |item| {
        if (std.mem.eql(u8, field, item.object.get("field").?.string)) return;
    }
    return error.TestMissingFieldError;
}

test "POST creates user, response has no password fields" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var res = try t.client.post("/api/users", ann);
    defer res.deinit();
    try expectStatus(res, 201);
    try testing.expectEqualStrings("application/json", res.header("content-type").?);
    try testing.expectEqual(@as(usize, 32), res.header("x-trace-id").?.len);
    try testing.expect(std.mem.indexOf(u8, res.body, "password") == null);
    try testing.expect(std.mem.indexOf(u8, res.body, "hash") == null);

    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqual(@as(i64, 1), parsed.value.object.get("id").?.integer);
    try testing.expectEqualStrings("ann", parsed.value.object.get("name").?.string);
}

test "duplicate email is 409 conflict" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var first = try t.client.post("/api/users", ann);
    first.deinit();
    var res = try t.client.post("/api/users", "{\"name\":\"x\",\"email\":\"ANN@example.com\",\"password\":\"12345678\"}");
    defer res.deinit();
    try expectStatus(res, 409);
    try expectCode(res, 2002);
}

test "invalid input is 422" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    const bad = [_][]const u8{
        "{\"name\":\" \",\"email\":\"a@b.io\",\"password\":\"12345678\"}",
        "{\"name\":\"a\",\"email\":\"not-an-email\",\"password\":\"12345678\"}",
        "{\"name\":\"a\",\"email\":\"a@b.io\",\"password\":\"short\"}",
    };
    const expected_field = [_][]const u8{ "name", "email", "password" };
    for (bad, expected_field) |body, field| {
        var res = try t.client.post("/api/users", body);
        defer res.deinit();
        try expectStatus(res, 422);
        try expectCode(res, 2010);
        try expectValidationField(res, field);
    }
}

test "malformed body: 400 bad json, 415 wrong content type, 413 over limit" {
    var t: Fixture = undefined;
    try setup(&t, .{ .limits = .{ .body_bytes = 32 } });
    defer t.deinit();

    {
        var res = try t.client.post("/api/users", "{nope");
        defer res.deinit();
        try expectStatus(res, 400);
    }
    {
        var res = try t.client.send(.{
            .method = .POST,
            .path = "/api/users",
            .body = "name=ann",
            .headers = &.{.{ "content-type", "text/plain" }},
        });
        defer res.deinit();
        try expectStatus(res, 415);
    }
    {
        var res = try t.client.post("/api/users", ann); // 超过 32 字节
        defer res.deinit();
        try expectStatus(res, 413);
    }
}

test "users page renders request-time data and follows the same pagination as JSON" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var empty = try t.client.get("/users");
    defer empty.deinit();
    try expectStatus(empty, 200);
    try testing.expectEqualStrings("text/html; charset=utf-8", empty.header("content-type").?);
    try testing.expect(std.mem.indexOf(u8, empty.body, "暂无用户") != null);

    for ([_][]const u8{ ann, bob }) |data| {
        var created = try t.client.post("/api/users", data);
        defer created.deinit();
        try expectStatus(created, 201);
    }

    var first = try t.client.get("/users?page=1&page_size=1");
    defer first.deinit();
    try expectStatus(first, 200);
    try testing.expect(std.mem.indexOf(u8, first.body, "<td>ann@example.com</td>") != null);
    try testing.expect(std.mem.indexOf(u8, first.body, "bob@example.com") == null);
    const next = "href=\"/users?page=2&amp;page_size=1\">下一页";
    try testing.expect(std.mem.indexOf(u8, first.body, next) != null);

    var second = try t.client.get("/users?page=2&page_size=1");
    defer second.deinit();
    try expectStatus(second, 200);
    try testing.expect(std.mem.indexOf(u8, second.body, "<td>bob@example.com</td>") != null);
    try testing.expect(std.mem.indexOf(u8, second.body, "ann@example.com") == null);
    const previous = "href=\"/users?page=1&amp;page_size=1\">上一页";
    try testing.expect(std.mem.indexOf(u8, second.body, previous) != null);
    try testing.expect(std.mem.indexOf(u8, second.body, "下一页") == null);

    var beyond = try t.client.get("/users?page=4294967295&page_size=1");
    defer beyond.deinit();
    try expectStatus(beyond, 200);
    try testing.expect(std.mem.indexOf(u8, beyond.body, "此页没有用户") != null);
    const first_link = "href=\"/users?page=1&amp;page_size=1\">返回第一页";
    try testing.expect(std.mem.indexOf(u8, beyond.body, first_link) != null);
}

test "users page escapes reserved HTML characters and omits credentials" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    const input =
        \\{"name":"<b>张三</b> & \"'","email":"a&b@example.com","password":"demo-secret"}
    ;
    var created = try t.client.post("/api/users", input);
    defer created.deinit();
    try expectStatus(created, 201);

    var page = try t.client.get("/users");
    defer page.deinit();
    try expectStatus(page, 200);
    const escaped = "<td>&lt;b&gt;张三&lt;/b&gt; &amp; &quot;&#39;</td><td>a&amp;b@example.com</td>";
    try testing.expect(std.mem.indexOf(u8, page.body, escaped) != null);
    try testing.expect(std.mem.indexOf(u8, page.body, "<b>张三</b>") == null);
    try testing.expect(std.mem.indexOf(u8, page.body, "demo-secret") == null);
    try testing.expect(std.mem.indexOf(u8, page.body, "password_hash") == null);
}

test "users page rejects malformed page numbers with the standard HTTP error" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var invalid = try t.client.get("/users?page=abc");
    defer invalid.deinit();
    try expectStatus(invalid, 400);
    try expectCode(invalid, 4400);
}

test "GET by id, list, DELETE lifecycle" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var c1 = try t.client.post("/api/users", ann);
    c1.deinit();
    var c2 = try t.client.post("/api/users", bob);
    c2.deinit();

    {
        var res = try t.client.get("/api/users/2");
        defer res.deinit();
        try expectStatus(res, 200);
        try testing.expect(std.mem.indexOf(u8, res.body, "\"bob\"") != null);
    }
    {
        var res = try t.client.get("/api/users?page=2&page_size=1");
        defer res.deinit();
        try expectStatus(res, 200);
        var parsed = try res.json();
        defer parsed.deinit();
        try testing.expectEqual(@as(i64, 2), parsed.value.object.get("total").?.integer);
        try testing.expectEqual(@as(i64, 2), parsed.value.object.get("page").?.integer);
        try testing.expectEqual(@as(usize, 1), parsed.value.object.get("records").?.array.items.len);
        try testing.expect(std.mem.indexOf(u8, res.body, "hash") == null);
    }
    {
        var res = try t.client.delete("/api/users/1");
        defer res.deinit();
        try expectStatus(res, 204);
        try testing.expectEqual(@as(usize, 0), res.body.len);
    }
    {
        var res = try t.client.get("/api/users/1");
        defer res.deinit();
        try expectStatus(res, 404);
        const trace = res.header("x-trace-id").?;
        try testing.expectEqual(@as(usize, 32), trace.len);
        var parsed = try res.json();
        defer parsed.deinit();
        try testing.expectEqual(@as(i64, 2001), parsed.value.object.get("code").?.integer);
        try testing.expectEqualStrings(trace, parsed.value.object.get("trace_id").?.string);
    }
}

test "routing errors: 400 bad id, 404 unknown path, 405 with Allow" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    {
        var res = try t.client.get("/api/users/abc");
        defer res.deinit();
        try expectStatus(res, 400);
    }
    {
        var res = try t.client.get("/api/nope");
        defer res.deinit();
        try expectStatus(res, 404);
    }
    {
        var res = try t.client.put("/api/users/1", "{}");
        defer res.deinit();
        try expectStatus(res, 405);
        try testing.expect(res.header("allow") != null);
    }
}

test "list page size is capped" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var res = try t.client.get("/api/users?page_size=1000000");
    defer res.deinit();
    try expectStatus(res, 200);
    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqual(@as(i64, @intCast(portico.PageQuery.max_page_size)), parsed.value.object.get("page_size").?.integer);
}
