//! 路由表：把编译期收集的 `Entry` 排成可按 method+path 查询的结构。
//!
//! 匹配优先级，逐段比较：
//!   字面段 > 参数段 `{x}` > 尾捕获 `{*x}`
//! 因此同时声明 `/users/me` 与 `/users/{id}` 时，`/users/me` 先命中。
//!
//! 语义：
//! - 找到「最高优先级的模板」后，只在该模板上找 method
//! - 该模板存在但没有这个 method → `method_not_allowed`，附带全部允许的 method
//! - 没有任何模板匹配 → `not_found`
//!
//! 实现取舍：用排好序的平坦线性扫描，而不是前缀树。
//! 理由：`Entry` 的段表在编译期已就绪，每段只是一次 `mem.eql`；
//! 路由数在几十条量级时，树带来的分支预测收益小于其复杂度与出错面。
//! M7 的基准若显示扫描成为热点，再换成树（设计文档 05 §4 预留了这个余地）。

const std = @import("std");
const pattern = @import("pattern.zig");
const declaration = @import("declaration.zig");

pub const Method = std.http.Method;
pub const Entry = declaration.Entry;
pub const Segment = pattern.Segment;
pub const Param = pattern.Param;

/// 单条路径最多能绑定的参数个数。
pub const max_params: usize = 8;
/// `Allow` 头最多列出的 method 数。
pub const max_allowed: usize = 8;

pub const MatchKind = enum { found, method_not_allowed, not_found };

pub const Match = struct {
    kind: MatchKind = .not_found,
    /// `found` 时非 null。
    entry: ?*const Entry = null,
    /// 路径参数，切片指向请求路径缓冲。
    params: []const Param = &.{},
    /// `method_not_allowed` 时非空。
    allowed: []const Method = &.{},
    /// 命中的模板（用于日志里的 `route` 字段，不记录实际路径）。
    template: []const u8 = "",
};

pub const Table = struct {
    allocator: std.mem.Allocator,
    /// 调用方传入的 entries，所有权不在本结构。
    entries: []const Entry,
    /// 按优先级排好的下标。
    order: []u32,

    pub fn init(allocator: std.mem.Allocator, entries: []const Entry) !Table {
        const order = try allocator.alloc(u32, entries.len);
        errdefer allocator.free(order);

        for (order, 0..) |*slot, i| slot.* = @intCast(i);
        std.mem.sort(u32, order, entries, lessThan);

        return .{ .allocator = allocator, .entries = @constCast(entries), .order = order };
    }

    pub fn deinit(self: *Table) void {
        self.allocator.free(self.order);
        self.* = undefined;
    }

    /// 匹配优先级：逐段比较，字面 > 参数 > 尾捕获。
    /// 全部同形时按 method 数值排序，保证结果确定、便于测试。
    fn lessThan(entries: []const Entry, a: u32, b: u32) bool {
        const sa = entries[a].segments;
        const sb = entries[b].segments;
        const common = @min(sa.len, sb.len);

        var i: usize = 0;
        while (i < common) : (i += 1) {
            const ra = rank(sa[i]);
            const rb = rank(sb[i]);
            if (ra != rb) return ra < rb;

            // 两段都是字面：按字典序，保证确定性
            if (std.meta.activeTag(sa[i]) == .literal) {
                switch (std.mem.order(u8, sa[i].literal, sb[i].literal)) {
                    .lt => return true,
                    .gt => return false,
                    .eq => {},
                }
            }
        }

        if (sa.len != sb.len) return sa.len < sb.len;
        return @backingInt(entries[a].method) < @backingInt(entries[b].method);
    }

    fn rank(seg: Segment) u2 {
        return switch (seg) {
            .literal => 0,
            .param => 1,
            .rest => 2,
        };
    }

    /// 匹配请求。`path` 为请求 target 中 `?` 之前的部分。
    ///
    /// `params_out` 至少 `max_params` 长；`allowed_out` 至少 `max_allowed` 长。
    /// 返回的切片都指向调用方缓冲或请求路径，不做分配。
    pub fn match(
        self: *const Table,
        method: Method,
        path: []const u8,
        params_out: []Param,
        allowed_out: []Method,
    ) Match {
        // 1) 找最高优先级的匹配模板
        var hit: ?*const Entry = null;
        var hit_params: []const Param = &.{};

        for (self.order) |idx| {
            const entry = &self.entries[idx];
            if (pattern.matchSegments(entry.segments, path, params_out)) |m| {
                hit = entry;
                hit_params = m.params;
                break;
            }
        }

        const entry = hit orelse return .{ .kind = .not_found };
        const template = entry.template;

        // 2) 在该模板上找 method（同模板可能有多条 method 条目）
        var n: usize = 0;
        for (self.entries) |*candidate| {
            if (!std.mem.eql(u8, candidate.template, template)) continue;

            if (candidate.method == method) {
                return .{
                    .kind = .found,
                    .entry = candidate,
                    .params = hit_params,
                    .template = template,
                };
            }
            if (n < allowed_out.len) {
                allowed_out[n] = candidate.method;
                n += 1;
            }
        }

        return .{
            .kind = .method_not_allowed,
            .params = hit_params,
            .allowed = allowed_out[0..n],
            .template = template,
        };
    }

    /// 路径是否存在（任意 method）。供 405 构造 `Allow` 之外的自检使用。
    pub fn hasPath(self: *const Table, path: []const u8) bool {
        var out: [max_params]Param = undefined;
        for (self.order) |idx| {
            if (pattern.matchSegments(self.entries[idx].segments, path, &out) != null) return true;
        }
        return false;
    }
};

/// 把 method 列表格式化成 `Allow` 头值，写入 `buf`。
/// 例：`GET, POST`。返回写入的切片。
pub fn formatAllow(methods: []const Method, buf: []u8) []const u8 {
    var n: usize = 0;
    for (methods, 0..) |m, i| {
        if (i != 0) {
            if (n + 2 > buf.len) break;
            buf[n] = ',';
            n += 1;
            buf[n] = ' ';
            n += 1;
        }
        const name = @tagName(m);
        if (n + name.len > buf.len) break;
        @memcpy(buf[n..][0..name.len], name);
        n += name.len;
    }
    return buf[0..n];
}

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------

const testing = std.testing;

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

test "allow header formatting single method" {
    const methods = [_]Method{.GET};
    var buf: [32]u8 = undefined;
    try testing.expectEqualStrings("GET", formatAllow(&methods, &buf));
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

const RouterEntry = @import("declaration.zig").Entry;

fn testCaller(
    _: *anyopaque,
    _: *const @import("declaration.zig").Entry,
    _: *std.http.Server.Request,
    _: []const @import("pattern.zig").Param,
    _: []const u8,
    _: *const @import("extract").Parts,
    _: *@import("declaration.zig").CallOutcome,
) void {}
