const std = @import("std");

pub const Method = std.http.Method;

pub fn route(comptime method: Method, comptime path: []const u8, comptime handler: anytype) type {
    return struct {
        pub const http_method: Method = method;
        pub const pattern = path;
        pub const endpoint = handler;
    };
}
pub fn get(comptime p: []const u8, comptime h: anytype) type {
    return route(.GET, p, h);
}

pub const Segment = union(enum) {
    literal: []const u8,
    param: []const u8,
    rest: []const u8,
};

/// 编译期把模式切成段。前导/重复 '/' 被归一。
pub fn parsePattern(comptime pattern: []const u8) []const Segment {
    comptime {
        var list: []const Segment = &.{};
        var it = std.mem.splitScalar(u8, pattern, '/');
        while (it.next()) |raw| {
            if (raw.len == 0) continue;
            const seg: Segment = blk: {
                if (raw.len > 2 and raw[0] == '{' and raw[raw.len - 1] == '}') {
                    if (raw[1] == '*') break :blk .{ .rest = raw[2 .. raw.len - 1] };
                    break :blk .{ .param = raw[1 .. raw.len - 1] };
                }
                break :blk .{ .literal = raw };
            };
            list = list ++ &[_]Segment{seg};
        }
        return list;
    }
}

/// 运行时分段（与 comptime 同规则），返回写入 out 的段数
fn splitPath(path: []const u8, out: [][]const u8) usize {
    var n: usize = 0;
    var it = std.mem.splitScalar(u8, path, '/');
    while (it.next()) |raw| {
        if (raw.len == 0) continue;
        if (n == out.len) break;
        out[n] = raw;
        n += 1;
    }
    return n;
}

pub const Param = struct { name: []const u8, value: []const u8 };
pub const Match = struct { params: []const Param, count: usize };

pub fn matchPattern(comptime pattern: []const u8, path: []const u8, out: []Param) ?Match {
    const segs = comptime parsePattern(pattern);
    var parts: [32][]const u8 = undefined;
    const part_n = splitPath(path, &parts);

    var pi: usize = 0;
    var out_n: usize = 0;
    for (segs, 0..) |seg, si| {
        switch (seg) {
            .literal => |lit| {
                if (pi >= part_n) return null;
                if (!std.mem.eql(u8, lit, parts[pi])) return null;
                pi += 1;
            },
            .param => |name| {
                if (pi >= part_n) return null;
                if (out_n == out.len) return null;
                out[out_n] = .{ .name = name, .value = parts[pi] };
                out_n += 1;
                pi += 1;
            },
            .rest => |name| {
                if (pi >= part_n) return null;
                if (out_n == out.len) return null;
                // 剩余部分拼回一个字符串（使用原始 path 切片以保持零拷贝）
                const start = @intFromPtr(parts[pi].ptr) - @intFromPtr(path.ptr);
                out[out_n] = .{ .name = name, .value = path[start..] };
                out_n += 1;
                return .{ .params = out[0..out_n], .count = out_n };
            },
        }
        _ = si;
    }
    if (pi != part_n) return null;
    return .{ .params = out[0..out_n], .count = out_n };
}

test "pattern parse normalizes slashes" {
    const segs = comptime parsePattern("/api/users/{id}/posts/{*rest}");
    try std.testing.expectEqual(@as(usize, 5), segs.len);
    try std.testing.expectEqual(std.meta.Tag(Segment).literal, std.meta.activeTag(segs[0]));
    try std.testing.expectEqualStrings("api", segs[0].literal);
    try std.testing.expectEqual(std.meta.Tag(Segment).param, std.meta.activeTag(segs[2]));
    try std.testing.expectEqualStrings("id", segs[2].param);
    try std.testing.expectEqual(std.meta.Tag(Segment).rest, std.meta.activeTag(segs[4]));
    try std.testing.expectEqualStrings("rest", segs[4].rest);
}

test "match literal param rest" {
    var buf: [4]Param = undefined;

    const m1 = matchPattern("/api/users/{id}", "/api/users/42", &buf).?;
    try std.testing.expectEqual(@as(usize, 1), m1.count);
    try std.testing.expectEqualStrings("id", m1.params[0].name);
    try std.testing.expectEqualStrings("42", m1.params[0].value);

    var buf2: [4]Param = undefined;
    const m2 = matchPattern("/files/{*path}", "/files/a/b/c.txt", &buf2).?;
    try std.testing.expectEqualStrings("a/b/c.txt", m2.params[0].value);

    var buf3: [4]Param = undefined;
    try std.testing.expect(matchPattern("/api/users/{id}", "/api/users", &buf3) == null);
    try std.testing.expect(matchPattern("/api/users/{id}", "/api/users/1/extra", &buf3) == null);
    try std.testing.expect(matchPattern("/api/users/{id}", "/v1/users/1", &buf3) == null);
}

test "trailing slash tolerated" {
    var buf: [2]Param = undefined;
    try std.testing.expect(matchPattern("/health", "/health/", &buf) != null);
}
