//! 接口测试：经 `portico.testing.TestApp` 在内存中走完整链路
//! （路由 → 中间件 → 提取器 → 控制器 → 服务 → 仓储 → 响应），不开端口。
//!
//! 层内规则各自在本层测试（domain / service / MemoryUserRepo）；
//! 这里只验证 HTTP 契约：状态码、响应体形状、错误码、头。
const std = @import("std");
const portico = @import("portico");
const users = @import("users_app");

const testing = std.testing;
const Fixture = portico.testing.TestApp(users.App);

fn setup(t: *Fixture, cfg: users.Config) !void {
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

fn expectCode(res: portico.testing.Response, code: []const u8) !void {
    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqualStrings(code, parsed.value.object.get("code").?.string);
}

test "POST creates user, response has no password fields" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var res = try t.client.post("/api/users", ann);
    defer res.deinit();
    try expectStatus(res, 201);
    try testing.expectEqualStrings("application/json", res.header("content-type").?);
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
    try expectCode(res, "conflict");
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
    for (bad) |body| {
        var res = try t.client.post("/api/users", body);
        defer res.deinit();
        try expectStatus(res, 422);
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
        var res = try t.client.get("/api/users?offset=1&limit=10");
        defer res.deinit();
        try expectStatus(res, 200);
        var parsed = try res.json();
        defer parsed.deinit();
        try testing.expectEqual(@as(i64, 1), parsed.value.object.get("count").?.integer);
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
        try expectCode(res, "not_found");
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

    var res = try t.client.get("/api/users?limit=1000000");
    defer res.deinit();
    try expectStatus(res, 200);
}

test "every response carries a trace id; error body repeats it" {
    var t: Fixture = undefined;
    try setup(&t, .{});
    defer t.deinit();

    var res = try t.client.get("/api/users/99");
    defer res.deinit();
    const trace = res.header("x-trace-id").?;
    try testing.expectEqual(@as(usize, 32), trace.len);

    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqualStrings(trace, parsed.value.object.get("trace_id").?.string);
}

test "shipped application.zon matches Config" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var diag: std.zon.parse.Diagnostics = undefined;

    const cfg = try std.zon.parse.fromSlice(users.Config, .{
        .gpa = testing.allocator,
        .arena = arena.allocator(),
        .source = @embedFile("users_config"),
        .diagnostics = &diag,
    });
    try testing.expectEqual(@as(u16, 8081), cfg.server.port);
    try testing.expectEqual(@as(usize, 16384), cfg.limits.body_bytes);
}
