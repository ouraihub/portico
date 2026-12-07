//! 路径模板的编译期切分与运行期匹配。
//!
//! 切分在编译期完成（模板是 comptime 字符串），运行期只按段比较：
//! 字面段用 `std.mem.eql`，参数段记录切片，尾捕获记录剩余部分。
//! 匹配过程零分配：返回的参数切片直接指向请求路径缓冲。

const std = @import("std");

/// 路径模板中的一段。
pub const Segment = union(enum) {
    /// 字面量，必须全等。
    literal: []const u8,
    /// 单段参数 `{name}`，匹配非空且不含 `/` 的一段。
    param: []const u8,
    /// 尾部捕获 `{*name}`，匹配剩余全部（含 `/`），只能出现在末尾。
    rest: []const u8,
};

/// 一段路径最多能有的段数。超出时匹配返回 null（对应 404），不 panic。
pub const max_segments: usize = 32;

/// 编译期切分模板。返回段切片，可在 `comptime` 上下文中使用。
///
/// 校验在切分时完成：非法标识符、未闭合花括号、`{*x}` 非末段、同名参数重复。
pub fn parsePattern(comptime raw: []const u8) []const Segment {
    comptime {
        @setEvalBranchQuota(20_000);
        if (validatePattern(raw)) |err_name| {
            @compileError("invalid route pattern \"" ++ raw ++ "\": " ++ err_name);
        }

        var list: []const Segment = &.{};

        if (raw.len == 0) return &[_]Segment{};

        var it = std.mem.splitScalar(u8, raw, '/');
        while (it.next()) |part| {
            // 前导与重复 '/' 产生空段，归一化时跳过
            if (part.len == 0) continue;

            const seg: Segment = blk: {
                if (part.len >= 2 and part[0] == '{' and part[part.len - 1] == '}') {
                    if (part[1] == '*') {
                        break :blk .{ .rest = part[2 .. part.len - 1] };
                    }
                    break :blk .{ .param = part[1 .. part.len - 1] };
                }
                break :blk .{ .literal = part };
            };

            list = list ++ &[_]Segment{seg};
        }
        return list;
    }
}

/// 校验模板合法性。与 `parsePattern` 共用同一套规则。
///
/// 返回 `?[]const u8`：null 表示合法，否则是错误名（"InvalidParamName" 等）。
/// 用字符串而非 error 值，是因为在 comptime 块里无法返回 error union；
/// 调用方（`parsePattern`、`route`）用 `@compileError` 把它变成编译错误。
pub fn validatePattern(comptime raw: []const u8) ?[]const u8 {
    comptime {
        @setEvalBranchQuota(20_000);
        // 空模板代表"控制器根路径"，由 joinPrefix 与前缀拼接后才有意义。
        // 单独使用会被 collect 拒绝（拼完仍是空）。
        if (raw.len == 0) return null;
        if (raw[0] != '/') return "EmptySegment";

        var names: []const []const u8 = &.{};
        var it = std.mem.splitScalar(u8, raw, '/');
        while (it.next()) |part| {
            // 前导与重复 '/' 产生空段，既有合法也有非法情况都不算错
            if (part.len == 0) continue;

            const is_param = part[0] == '{';
            const is_rest = is_param and part.len > 1 and part[1] == '*';

            if (is_param) {
                if (part.len < 2 or part[part.len - 1] != '}') return "UnclosedBrace";
                const name = if (is_rest) part[2 .. part.len - 1] else part[1 .. part.len - 1];
                if (name.len == 0) return "EmptyParamName";
                if (!isIdentifier(name)) return "InvalidParamName";

                for (names) |prev| {
                    if (std.mem.eql(u8, prev, name)) return "DuplicateParam";
                }
                names = names ++ &[_][]const u8{name};
            } else {
                // 字面段里出现花括号是笔误
                if (std.mem.indexOfScalar(u8, part, '{') != null) return "UnclosedBrace";
                if (std.mem.indexOfScalar(u8, part, '}') != null) return "UnclosedBrace";
            }

            if (is_rest) {
                // 后面还有非空段 → {*x} 不是末段
                var rest_it = it;
                while (rest_it.next()) |next_part| {
                    if (next_part.len != 0) return "RestNotLast";
                }
            }
        }
        return null;
    }
}

fn isIdentifier(comptime s: []const u8) bool {
    if (s.len == 0) return false;
    for (s, 0..) |c, i| {
        if (i == 0) {
            if (!std.ascii.isAlphabetic(c) and c != '_') return false;
        } else {
            if (!std.ascii.isAlphanumeric(c) and c != '_') return false;
        }
    }
    return true;
}

/// 单个路径参数。定义在 base 层，extract 与 app 共用。
pub const Param = @import("base").Param;

/// 匹配结果。`params` 指向调用方提供的栈数组。
pub const Match = struct {
    params: []const Param,
};

/// 运行期匹配入口：模板在编译期切分，路径在运行期按段比较。
///
/// `out` 由调用方提供，长度至少等于模板的参数个数。返回 null 表示不匹配。
/// 不分配：返回的 `value` 切片指向 `path`。
pub fn matchPattern(
    comptime template: []const u8,
    path: []const u8,
    out: []Param,
) ?Match {
    return matchSegments(comptime parsePattern(template), path, out);
}

/// 运行期匹配：段表由调用方提供（编译期算好的），不在热路径上解析模板。
pub fn matchSegments(segs: []const Segment, path: []const u8, out: []Param) ?Match {
    var parts: [max_segments][]const u8 = undefined;
    const part_count = splitPath(path, &parts);

    var pi: usize = 0; // 已消费的路径段
    var out_n: usize = 0;

    for (segs) |seg| switch (seg) {
        .literal => |lit| {
            if (pi >= part_count) return null;
            if (!std.mem.eql(u8, lit, parts[pi])) return null;
            pi += 1;
        },
        .param => |name| {
            if (pi >= part_count) return null;
            if (out_n == out.len) return null;
            out[out_n] = .{ .name = name, .value = parts[pi] };
            out_n += 1;
            pi += 1;
        },
        .rest => |name| {
            if (pi >= part_count) return null;
            if (out_n == out.len) return null;
            // 剩余部分拼回原始切片：沿指针偏移，不复制
            const start = @intFromPtr(parts[pi].ptr) - @intFromPtr(path.ptr);
            out[out_n] = .{ .name = name, .value = path[start..] };
            out_n += 1;
            // 尾捕获吃掉余下全部
            return .{ .params = out[0..out_n] };
        },
    };

    if (pi != part_count) return null;
    return .{ .params = out[0..out_n] };
}

/// 与编译期切分同规则：跳过空段。
fn splitPath(path: []const u8, out: [][]const u8) usize {
    var n: usize = 0;
    var it = std.mem.splitScalar(u8, path, '/');
    while (it.next()) |part| {
        if (part.len == 0) continue;
        if (n == out.len) break;
        out[n] = part;
        n += 1;
    }
    return n;
}

/// 模板的参数个数，编译期可算。
pub fn paramCount(comptime template: []const u8) usize {
    const segs = comptime parsePattern(template);
    var n: usize = 0;
    for (segs) |s| switch (s) {
        .literal => {},
        .param, .rest => n += 1,
    };
    return n;
}

/// 归一化后的模板标识，用于冲突检测与日志里的 `route` 字段。
/// 例：`//users//{id}/` → `/users/{id}`。
pub fn normalized(comptime template: []const u8) []const u8 {
    return comptime blk: {
        var buf: [256]u8 = undefined;
        var n: usize = 0;
        const segs = parsePattern(template);
        if (segs.len == 0) break :blk "/";
        for (segs) |seg| {
            buf[n] = '/';
            n += 1;
            const text = switch (seg) {
                .literal => |s| s,
                .param => |s| "{" ++ s ++ "}",
                .rest => |s| "{*" ++ s ++ "}",
            };
            for (text) |c| {
                buf[n] = c;
                n += 1;
            }
        }
        const out = buf[0..n].*;
        break :blk &out;
    };
}

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------

const testing = std.testing;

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
    var buf: [4]Param = undefined;
    const m = matchPattern("/api/users/{id}", "/api/users/42", &buf).?;
    try testing.expectEqual(@as(usize, 1), m.params.len);
    try testing.expectEqualStrings("id", m.params[0].name);
    try testing.expectEqualStrings("42", m.params[0].value);
}

test "match rest captures remainder with slashes" {
    var buf: [4]Param = undefined;
    const m = matchPattern("/files/{*path}", "/files/a/b/c.txt", &buf).?;
    try testing.expectEqual(@as(usize, 1), m.params.len);
    try testing.expectEqualStrings("a/b/c.txt", m.params[0].value);
}

test "match rejects wrong arity and wrong literals" {
    var buf: [4]Param = undefined;
    try testing.expect(matchPattern("/api/users/{id}", "/api/users", &buf) == null);
    try testing.expect(matchPattern("/api/users/{id}", "/api/users/1/extra", &buf) == null);
    try testing.expect(matchPattern("/api/users/{id}", "/v1/users/1", &buf) == null);
}

test "trailing slash tolerated" {
    var buf: [2]Param = undefined;
    try testing.expect(matchPattern("/health", "/health/", &buf) != null);
    try testing.expect(matchPattern("/health/", "/health", &buf) != null);
}

test "repeated slashes in request path tolerated" {
    var buf: [2]Param = undefined;
    try testing.expect(matchPattern("/a/b", "//a///b", &buf) != null);
}

test "empty literal segment never matches empty request segment" {
    var buf: [2]Param = undefined;
    // 参数段不能为空
    try testing.expect(matchPattern("/u/{id}", "/u/", &buf) == null);
    try testing.expect(matchPattern("/u/{id}", "/u", &buf) == null);
}

test "root matches empty and slash" {
    var buf: [1]Param = undefined;
    try testing.expect(matchPattern("/", "/", &buf) != null);
    try testing.expect(matchPattern("/", "", &buf) != null);
}

test "out buffer too small yields null, not overflow" {
    var one: [1]Param = undefined;
    try testing.expect(matchPattern("/a/{x}/b/{y}", "/a/1/b/2", &one) == null);
}
