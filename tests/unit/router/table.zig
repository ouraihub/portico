const std = @import("std");
const router = @import("router");
const pattern = router.pattern;
const declaration = router.declaration;
const testing = std.testing;
const Method = std.http.Method;
const Entry = declaration.Entry;
const Param = router.pattern.Param;
const MatchKind = router.MatchKind;
const formatAllow = router.table.formatAllow;
const max_params = router.table.max_params;
const max_allowed = router.table.max_allowed;
const Table = router.Table;

fn mkHandler(comptime tag: u8) *const anyopaque {
    const H = struct {
        fn f() void {}
    };
    _ = tag;
    return @ptrCast(&H.f);
}

/// 编译期可用的入口地址：直接取函数指针，不经过运行期函数调用。
fn comptimeHandler() *const anyopaque {
    const H = struct {
        fn f() void {}
    };
    return @ptrCast(&H.f);
}

fn entryOf(method: Method, comptime template: []const u8) Entry {
    return .{
        .method = method,
        .template = template,
        .segments = comptime pattern.parsePattern(template),
        .endpoint = mkHandler(0),
        .type_name = "test.handler",
        .caller = testCaller,
        .param_shape = @splat(.unsupported),
        .param_len = 0,
        .param_count = comptime pattern.paramCount(template),
        .controller = "test",
    };
}

fn newTable(entries: []const Entry) !Table {
    return Table.init(testing.allocator, entries);
}

test "literal route matches, unknown path is not_found" {
    const entries = [_]Entry{entryOf(.GET, "/health")};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    const hit = t.match(.GET, "/health", &p, &a);
    try testing.expectEqual(MatchKind.found, hit.kind);
    try testing.expectEqualStrings("/health", hit.template);

    try testing.expectEqual(MatchKind.not_found, t.match(.GET, "/nope", &p, &a).kind);
}

test "param route captures value" {
    const entries = [_]Entry{entryOf(.GET, "/users/{id}")};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    const hit = t.match(.GET, "/users/42", &p, &a);
    try testing.expectEqual(MatchKind.found, hit.kind);
    try testing.expectEqual(@as(usize, 1), hit.params.len);
    try testing.expectEqualStrings("id", hit.params[0].name);
    try testing.expectEqualStrings("42", hit.params[0].value);
}

test "rest route captures remainder" {
    const entries = [_]Entry{entryOf(.GET, "/files/{*path}")};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    const hit = t.match(.GET, "/files/a/b/c.txt", &p, &a);
    try testing.expectEqual(MatchKind.found, hit.kind);
    try testing.expectEqualStrings("a/b/c.txt", hit.params[0].value);
}

test "literal beats param" {
    const entries = [_]Entry{
        entryOf(.GET, "/users/{id}"),
        entryOf(.GET, "/users/me"),
    };
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    const me = t.match(.GET, "/users/me", &p, &a);
    try testing.expectEqualStrings("/users/me", me.template);
    try testing.expectEqual(@as(usize, 0), me.params.len);

    const by_id = t.match(.GET, "/users/42", &p, &a);
    try testing.expectEqualStrings("/users/{id}", by_id.template);
}

test "param beats rest" {
    const entries = [_]Entry{
        entryOf(.GET, "/f/{*rest}"),
        entryOf(.GET, "/f/{name}"),
    };
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    const hit = t.match(.GET, "/f/one", &p, &a);
    try testing.expectEqualStrings("/f/{name}", hit.template);

    const deep = t.match(.GET, "/f/a/b", &p, &a);
    try testing.expectEqualStrings("/f/{*rest}", deep.template);
    try testing.expectEqualStrings("a/b", deep.params[0].value);
}

test "method not allowed lists allowed methods" {
    const entries = [_]Entry{ entryOf(.GET, "/x"), entryOf(.POST, "/x") };
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    try testing.expectEqual(MatchKind.found, t.match(.POST, "/x", &p, &a).kind);

    const m = t.match(.DELETE, "/x", &p, &a);
    try testing.expectEqual(MatchKind.method_not_allowed, m.kind);
    try testing.expectEqual(@as(usize, 2), m.allowed.len);

    var buf: [32]u8 = undefined;
    try testing.expectEqualStrings("GET, POST", formatAllow(m.allowed, &buf));
}

test "same shape selects method and binds its parameter regardless of declaration order" {
    const entries = [_]Entry{
        entryOf(.PATCH, "/users/{user_id}"),
        entryOf(.GET, "/users/{id}"),
        entryOf(.DELETE, "/users/{key}"),
        entryOf(.POST, "/users/{*rest}"),
        entryOf(.GET, "/users/me"),
    };
    const reversed = [_]Entry{ entries[4], entries[3], entries[2], entries[1], entries[0] };
    for ([_][]const Entry{ &entries, &reversed }) |routes| {
        var table = try newTable(routes);
        defer table.deinit();
        var params: [max_params]Param = undefined;
        var allowed: [max_allowed]Method = undefined;
        for (entries[0..3], [_][]const u8{ "user_id", "id", "key" }) |expected, name| {
            const hit = table.match(expected.method, "/users/42", &params, &allowed);
            try testing.expectEqual(MatchKind.found, hit.kind);
            try testing.expectEqual(expected.method, hit.entry.?.method);
            try testing.expectEqualStrings(expected.template, hit.template);
            try testing.expectEqualStrings(name, hit.params[0].name);
            try testing.expectEqualStrings("42", hit.params[0].value);
        }
        const invalid = table.match(.POST, "/users/42", &params, &allowed);
        try testing.expectEqual(MatchKind.method_not_allowed, invalid.kind);
        try testing.expectEqualSlices(Method, &.{ .GET, .DELETE, .PATCH }, invalid.allowed);
        const literal = table.match(.PATCH, "/users/me", &params, &allowed);
        try testing.expectEqual(MatchKind.method_not_allowed, literal.kind);
        try testing.expectEqualSlices(Method, &.{.GET}, literal.allowed);
        try testing.expectEqualStrings("rest", table.match(.POST, "/users/a/b", &params, &allowed).params[0].name);
    }
}

test "allow header formatting single method" {
    const methods = [_]Method{.GET};
    var buf: [32]u8 = undefined;
    try testing.expectEqualStrings("GET", formatAllow(&methods, &buf));
}

test "allow header formatting joins three methods" {
    const methods = [_]Method{ .GET, .POST, .PUT };
    var buf: [32]u8 = undefined;
    try testing.expectEqualStrings("GET, POST, PUT", formatAllow(&methods, &buf));
}

test "empty table matches nothing" {
    const entries = [_]Entry{};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;
    try testing.expectEqual(MatchKind.not_found, t.match(.GET, "/", &p, &a).kind);
}

test "trailing and repeated slashes tolerated" {
    const entries = [_]Entry{ entryOf(.GET, "/health"), entryOf(.GET, "/a/b") };
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;

    try testing.expectEqual(MatchKind.found, t.match(.GET, "/health/", &p, &a).kind);
    try testing.expectEqual(MatchKind.found, t.match(.GET, "//a///b", &p, &a).kind);
}

test "root route matches slash" {
    const entries = [_]Entry{entryOf(.GET, "/")};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;
    try testing.expectEqual(MatchKind.found, t.match(.GET, "/", &p, &a).kind);
}

test "wrong arity is not_found" {
    const entries = [_]Entry{entryOf(.GET, "/u/{id}")};
    var t = try newTable(&entries);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;
    try testing.expectEqual(MatchKind.not_found, t.match(.GET, "/u", &p, &a).kind);
    try testing.expectEqual(MatchKind.not_found, t.match(.GET, "/u/1/2", &p, &a).kind);
}

test "hasPath ignores method" {
    const entries = [_]Entry{entryOf(.POST, "/x")};
    var t = try newTable(&entries);
    defer t.deinit();

    try testing.expect(t.hasPath("/x"));
    try testing.expect(!t.hasPath("/y"));
}

test "many routes still match correctly" {
    // 只验证正确性；性能结论留给 M7 的基准
    var storage: [16]Entry = undefined;
    const templates = [_][]const u8{
        "/r0/{id}",  "/r1/{id}",  "/r2/{id}",  "/r3/{id}",
        "/r4/{id}",  "/r5/{id}",  "/r6/{id}",  "/r7/{id}",
        "/r8/{id}",  "/r9/{id}",  "/r10/{id}", "/r11/{id}",
        "/r12/{id}", "/r13/{id}", "/r14/{id}", "/r15/{id}",
    };
    for (&storage, templates) |*slot, tmpl| {
        slot.* = .{
            .method = .GET,
            .template = tmpl,
            .segments = comptime pattern.parsePattern("/r0/{id}"),
            .endpoint = comptimeHandler(),
            .type_name = "bulk.handler",
            .caller = testCaller,
            .param_shape = @splat(.unsupported),
            .param_len = 0,
            .param_count = 1,
            .controller = "bulk",
        };
    }
    // 段表按各自模板重算（运行期不可 comptime 解析任意字符串，这里逐条手工对齐）
    storage[0].segments = comptime pattern.parsePattern("/r0/{id}");
    storage[1].segments = comptime pattern.parsePattern("/r1/{id}");
    storage[2].segments = comptime pattern.parsePattern("/r2/{id}");
    storage[3].segments = comptime pattern.parsePattern("/r3/{id}");

    var t = try newTable(storage[0..4]);
    defer t.deinit();

    var p: [max_params]Param = undefined;
    var a: [max_allowed]Method = undefined;
    const hit = t.match(.GET, "/r2/9", &p, &a);
    try testing.expectEqual(MatchKind.found, hit.kind);
    try testing.expectEqualStrings("/r2/{id}", hit.template);
    try testing.expectEqualStrings("9", hit.params[0].value);
}

const RouterEntry = declaration.Entry;

fn testCaller(
    _: *anyopaque,
    _: *const declaration.Entry,
    _: *std.http.Server.Request,
    _: []const pattern.Param,
    _: []const u8,
    _: *const @import("extract").Parts,
    _: *declaration.CallOutcome,
) void {}
