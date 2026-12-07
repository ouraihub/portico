const std = @import("std");
const core = @import("core");
const extract = @import("extract");
const testing = std.testing;

const Error = extract.Error;
const Parts = extract.Parts;
const Param = extract.Param;
const Path = extract.Path;
const find = extract.find;
const Query = extract.Query;
const Json = extract.Json;
const Header = extract.Header;
const Validation = extract.Validation;
const RequestArena = extract.RequestArena;

fn partsWith(params: []const Param) Parts {
    return .{ .params = params, .allocator = testing.allocator };
}

test "Path(u64) parses an integer" {
    const ps = [_]Param{.{ .name = "id", .value = "42" }};
    var parts = partsWith(&ps);
    const got = try Path(u64).extract(&parts);
    try testing.expectEqual(@as(u64, 42), got.value);
}

test "Path(u64) rejects non numeric" {
    const ps = [_]Param{.{ .name = "id", .value = "abc" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path(u64) rejects overflow" {
    const ps = [_]Param{.{ .name = "id", .value = "99999999999999999999999" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path([]const u8) passes through" {
    const ps = [_]Param{.{ .name = "slug", .value = "hello-world" }};
    var parts = partsWith(&ps);
    const got = try Path([]const u8).extract(&parts);
    try testing.expectEqualStrings("hello-world", got.value);
}

test "Path requires exactly one param" {
    const ps = [_]Param{};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path(struct) binds by field name" {
    const Ids = struct { org: u32, user: u64 };
    const ps = [_]Param{ .{ .name = "org", .value = "7" }, .{ .name = "user", .value = "123" } };
    var parts = partsWith(&ps);
    const got = try Path(Ids).extract(&parts);
    try testing.expectEqual(@as(u32, 7), got.value.org);
    try testing.expectEqual(@as(u64, 123), got.value.user);
}

test "Path(struct) fails when a field is missing" {
    const Ids = struct { org: u32, user: u64 };
    const ps = [_]Param{.{ .name = "org", .value = "7" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(Ids).extract(&parts));
}

test "find returns null for unknown name" {
    const ps = [_]Param{.{ .name = "a", .value = "1" }};
    try testing.expect(find(&ps, "a") != null);
    try testing.expect(find(&ps, "b") == null);
}

test "Query decodes fields with defaults and optionals" {
    const Q = struct { page: u32 = 1, size: u32 = 20, q: ?[]const u8 = null, active: bool = false };
    var parts: Parts = .{ .query_raw = "?size=50&q=hello%20world&active=true", .allocator = testing.allocator };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    parts.allocator = arena.allocator();
    const got = try Query(Q).extract(&parts);
    try testing.expectEqual(@as(u32, 1), got.value.page);
    try testing.expectEqual(@as(u32, 50), got.value.size);
    try testing.expectEqualStrings("hello world", got.value.q.?);
    try testing.expect(got.value.active);
}

test "Query plus sign decodes to space" {
    const Q = struct { q: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var parts: Parts = .{ .query_raw = "q=a+b", .allocator = arena.allocator() };
    const got = try Query(Q).extract(&parts);
    try testing.expectEqualStrings("a b", got.value.q);
}

test "Query missing required field is 400" {
    const Q = struct { id: u32 };
    var parts: Parts = .{ .query_raw = "", .allocator = testing.allocator };
    try testing.expectError(error.BadRequest, Query(Q).extract(&parts));
}

test "Query bad integer is 400" {
    const Q = struct { id: u32 };
    var parts: Parts = .{ .query_raw = "id=xx", .allocator = testing.allocator };
    try testing.expectError(error.BadRequest, Query(Q).extract(&parts));
}

test "Query first duplicate key wins" {
    const Q = struct { k: u32 };
    var parts: Parts = .{ .query_raw = "k=1&k=2", .allocator = testing.allocator };
    const got = try Query(Q).extract(&parts);
    try testing.expectEqual(@as(u32, 1), got.value.k);
}

const FakeReq = struct {
    headers: []const [2][]const u8,
    body: []const u8,
    fn header(ctx: *anyopaque, name: []const u8) ?[]const u8 {
        const self: *FakeReq = @ptrCast(@alignCast(ctx));
        for (self.headers) |h| if (std.ascii.eqlIgnoreCase(h[0], name)) return h[1];
        return null;
    }
    fn readBody(ctx: *anyopaque, allocator: std.mem.Allocator) Error![]const u8 {
        const self: *FakeReq = @ptrCast(@alignCast(ctx));
        return allocator.dupe(u8, self.body);
    }
    fn parts(self: *FakeReq, allocator: std.mem.Allocator, limit: usize) Parts {
        return .{ .header_fn = header, .header_ctx = self, .body_fn = readBody, .body_ctx = self, .body_limit = limit, .allocator = allocator };
    }
};

test "Json parses body" {
    const T = struct { name: []const u8, age: u32 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "Content-Type", "application/json; charset=utf-8" }}, .body = "{\"name\":\"ann\",\"age\":30}" };
    const input = fr.parts(arena.allocator(), 1024);
    const got = try Json(T).extract(&input);
    try testing.expectEqualStrings("ann", got.value.name);
    try testing.expectEqual(@as(u32, 30), got.value.age);
}

test "Json wrong content type is 415" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "content-type", "text/plain" }}, .body = "{}" };
    const input = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.UnsupportedMediaType, Json(T).extract(&input));
}

test "Json missing content type is 415" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{}, .body = "{}" };
    const input = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.UnsupportedMediaType, Json(T).extract(&input));
}

test "Json content-length over limit is 413 before reading" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{ .{ "content-type", "application/json" }, .{ "content-length", "5000" } }, .body = "{}" };
    const input = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.PayloadTooLarge, Json(T).extract(&input));
}

test "Json malformed body is 400" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "content-type", "application/json" }}, .body = "{not json" };
    const input = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.BadRequest, Json(T).extract(&input));
}

test "Json unknown field is 400" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "content-type", "application/json" }}, .body = "{\"name\":\"x\",\"extra\":1}" };
    const input = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.BadRequest, Json(T).extract(&input));
}

test "Header is case insensitive and optional" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "X-Request-Id", "abc" }}, .body = "" };
    const input = fr.parts(arena.allocator(), 1024);
    const got = try Header("x-request-id").extract(&input);
    try testing.expectEqualStrings("abc", got.value.?);
    const missing = try Header("x-missing").extract(&input);
    try testing.expect(missing.value == null);
}

test "RequestArena exposes the parts allocator" {
    const input: Parts = .{ .allocator = testing.allocator };
    const a = try RequestArena.extract(&input);
    const buf = try a.allocator.alloc(u8, 4);
    defer testing.allocator.free(buf);
    try testing.expectEqual(@as(usize, 4), buf.len);
}

test "Validation hands out the request collector" {
    var collected: core.ValidationErrors = .{};
    const input: Parts = .{ .validation = &collected, .allocator = testing.allocator };
    const v = try Validation.extract(&input);
    v.errors.add("email", "invalid");
    try testing.expectEqual(@as(usize, 1), collected.slice().len);
    const bare: Parts = .{ .allocator = testing.allocator };
    try testing.expectError(error.Internal, Validation.extract(&bare));
}
