const std = @import("std");
const pattern = @import("router").pattern;
const base = @import("base");
const testing = std.testing;
const parsePattern = pattern.parsePattern;
const paramCount = pattern.paramCount;
const normalized = pattern.normalized;
const validatePattern = pattern.validatePattern;
const matchPattern = pattern.matchPattern;

test "parsePattern normalizes leading and repeated slashes" {
    const segs = comptime parsePattern("//api///users/");
    try testing.expectEqual(@as(usize, 2), segs.len);
    try testing.expectEqualStrings("api", segs[0].literal);
    try testing.expectEqualStrings("users", segs[1].literal);
}

test "parsePattern classifies literal, param, rest" {
    const segs = comptime parsePattern("/api/users/{id}/posts/{*rest}");
    try testing.expectEqual(@as(usize, 5), segs.len);
    try testing.expectEqualStrings("api", segs[0].literal);
    try testing.expectEqualStrings("id", segs[2].param);
    try testing.expectEqualStrings("rest", segs[4].rest);
}

test "root pattern has no segments" {
    const segs = comptime parsePattern("/");
    try testing.expectEqual(@as(usize, 0), segs.len);
}

test "paramCount counts params and rest" {
    try testing.expectEqual(@as(usize, 0), comptime paramCount("/api/users"));
    try testing.expectEqual(@as(usize, 1), comptime paramCount("/api/users/{id}"));
    try testing.expectEqual(@as(usize, 2), comptime paramCount("/o/{org}/u/{user}"));
    try testing.expectEqual(@as(usize, 2), comptime paramCount("/f/{id}/{*path}"));
}

test "normalized template is canonical" {
    try testing.expectEqualStrings("/users/{id}", comptime normalized("//users//{id}/"));
    try testing.expectEqualStrings("/", comptime normalized("/"));
    try testing.expectEqualStrings("/files/{*p}", comptime normalized("/files/{*p}"));
}

test "validation rejects bad patterns" {
    comptime {
        try testing.expectEqualStrings("InvalidParamName", validatePattern("/u/{1abc}").?);
        try testing.expectEqualStrings("InvalidParamName", validatePattern("/u/{a-b}").?);
        try testing.expectEqualStrings("EmptyParamName", validatePattern("/u/{}").?);
        try testing.expectEqualStrings("RestNotLast", validatePattern("/f/{*p}/tail").?);
        try testing.expectEqualStrings("DuplicateParam", validatePattern("/u/{id}/v/{id}").?);
        try testing.expectEqualStrings("UnclosedBrace", validatePattern("/u/{id").?);
        try testing.expectEqualStrings("EmptySegment", validatePattern("no-leading-slash").?);
    }
}

test "validation accepts good patterns" {
    comptime {
        try testing.expect(validatePattern("/") == null);
        // 空模板：控制器根路径，拼接前缀后才有意义
        try testing.expect(validatePattern("") == null);
        try testing.expect(validatePattern("/users") == null);
        try testing.expect(validatePattern("/users/{id}") == null);
        try testing.expect(validatePattern("/files/{*path}") == null);
        try testing.expect(validatePattern("/_x/{_y1}") == null);
        try testing.expect(validatePattern("/a/{b}/c") == null);
    }
}

test "match literal and param" {
    var buf: [4]base.Param = undefined;
    const m = matchPattern("/api/users/{id}", "/api/users/42", &buf).?;
    try testing.expectEqual(@as(usize, 1), m.params.len);
    try testing.expectEqualStrings("id", m.params[0].name);
    try testing.expectEqualStrings("42", m.params[0].value);
}

test "match rest captures remainder with slashes" {
    var buf: [4]base.Param = undefined;
    const m = matchPattern("/files/{*path}", "/files/a/b/c.txt", &buf).?;
    try testing.expectEqual(@as(usize, 1), m.params.len);
    try testing.expectEqualStrings("a/b/c.txt", m.params[0].value);
}

test "match rejects wrong arity and wrong literals" {
    var buf: [4]base.Param = undefined;
    try testing.expect(matchPattern("/api/users/{id}", "/api/users", &buf) == null);
    try testing.expect(matchPattern("/api/users/{id}", "/api/users/1/extra", &buf) == null);
    try testing.expect(matchPattern("/api/users/{id}", "/v1/users/1", &buf) == null);
}

test "trailing slash tolerated" {
    var buf: [2]base.Param = undefined;
    try testing.expect(matchPattern("/health", "/health/", &buf) != null);
    try testing.expect(matchPattern("/health/", "/health", &buf) != null);
}

test "repeated slashes in request path tolerated" {
    var buf: [2]base.Param = undefined;
    try testing.expect(matchPattern("/a/b", "//a///b", &buf) != null);
}

test "empty literal segment never matches empty request segment" {
    var buf: [2]base.Param = undefined;
    // 参数段不能为空
    try testing.expect(matchPattern("/u/{id}", "/u/", &buf) == null);
    try testing.expect(matchPattern("/u/{id}", "/u", &buf) == null);
}

test "root matches empty and slash" {
    var buf: [1]base.Param = undefined;
    try testing.expect(matchPattern("/", "/", &buf) != null);
    try testing.expect(matchPattern("/", "", &buf) != null);
}

test "out buffer too small yields null, not overflow" {
    var one: [1]base.Param = undefined;
    try testing.expect(matchPattern("/a/{x}/b/{y}", "/a/1/b/2", &one) == null);
}
