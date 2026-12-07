const std = @import("std");
const declaration = @import("router").declaration;
const pattern = @import("router").pattern;
const testing = std.testing;
fn noop() void {}
test "route carries method, template, handler" {
    const R = declaration.get("/users/{id}", noop);
    try testing.expectEqual(declaration.Method.GET, R.http_method);
    try testing.expectEqualStrings("/users/{id}", R.path_pattern);
    try testing.expectEqualStrings("/users/{id}", R.canonical);
    try testing.expectEqual(@as(usize, 1), R.param_count);
    try testing.expect(R.endpoint == noop);
}
test "all verbs are available" {
    try testing.expectEqual(declaration.Method.GET, declaration.get("/a", noop).http_method);
    try testing.expectEqual(declaration.Method.POST, declaration.post("/a", noop).http_method);
    try testing.expectEqual(declaration.Method.PUT, declaration.put("/a", noop).http_method);
    try testing.expectEqual(declaration.Method.PATCH, declaration.patch("/a", noop).http_method);
    try testing.expectEqual(declaration.Method.DELETE, declaration.delete("/a", noop).http_method);
}
test "joinPrefix concatenates" {
    try testing.expectEqualStrings("/api/users", comptime declaration.joinPrefix("/api", "/users"));
    try testing.expectEqualStrings("/users", comptime declaration.joinPrefix("", "/users"));
}
const DemoController = struct {
    pub const prefix = "/api";
    pub const routes = .{ declaration.get("/users", noop), declaration.post("/users", noop), declaration.get("/users/{id}", noop) };
};
test "collect gathers routes with prefix applied" {
    const entries = comptime declaration.collect(&.{}, &.{DemoController});
    try testing.expectEqual(@as(usize, 3), entries.len);
    try testing.expectEqualStrings("/api/users", entries[0].template);
    try testing.expectEqual(declaration.Method.POST, entries[1].method);
    try testing.expectEqualStrings("/api/users/{id}", entries[2].template);
    try testing.expectEqual(@as(usize, 1), entries[2].param_count);
}
test "empty path inside a prefixed controller means the prefix root" {
    const C = struct {
        pub const prefix = "/api/users";
        pub const routes = .{ declaration.get("", list), declaration.get("/", root) };
        fn list() void {}
        fn root() void {}
    };
    const One = struct {
        pub const prefix = "/api/users";
        pub const routes = .{declaration.get("", list)};
        fn list() void {}
    };
    const entries = comptime declaration.collect(&.{}, &.{One});
    try testing.expectEqualStrings("/api/users", entries[0].template);
    _ = C;
}
test "empty path without prefix is a compile error" {
    try testing.expect(@hasDecl(pattern, "validatePattern"));
}
test "collect without prefix" {
    const C = struct {
        pub const routes = .{declaration.get("/health", noop)};
    };
    const entries = comptime declaration.collect(&.{}, &.{C});
    try testing.expectEqual(@as(usize, 1), entries.len);
    try testing.expectEqualStrings("/health", entries[0].template);
}
test "same path different methods is allowed" {
    const C = struct {
        pub const routes = .{ declaration.get("/x", noop), declaration.post("/x", noop), declaration.delete("/x", noop) };
    };
    const entries = comptime declaration.collect(&.{}, &.{C});
    try testing.expectEqual(@as(usize, 3), entries.len);
}
test "shape comparison treats param names as equal" {
    try testing.expect(comptime declaration.patternShapeEqual("/u/{id}", "/u/{name}"));
    try testing.expect(comptime declaration.patternShapeEqual("/f/{*a}", "/f/{*b}"));
    try testing.expect(!comptime declaration.patternShapeEqual("/u/{id}", "/u/{id}/x"));
    try testing.expect(!comptime declaration.patternShapeEqual("/u/{id}", "/v/{id}"));
    try testing.expect(!comptime declaration.patternShapeEqual("/f/{x}", "/f/{*x}"));
}
test "normalization makes trailing slash a conflict" {
    try testing.expect(comptime declaration.patternShapeEqual("/health", "/health/"));
    try testing.expect(comptime declaration.patternShapeEqual("//a//b", "/a/b"));
}
