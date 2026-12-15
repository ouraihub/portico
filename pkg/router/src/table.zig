//! 路由表：把编译期收集的 `Entry` 排成可按 method+path 查询的结构。
//!
//! 匹配优先级，逐段比较：
//!   字面段 > 参数段 `{x}` > 尾捕获 `{*x}`
//! 因此同时声明 `/users/me` 与 `/users/{id}` 时，`/users/me` 先命中。
//!
//! 语义：
//! - 找到最高优先级的形状后，只在同形路由组内找 method
//! - 该组没有这个 method → `method_not_allowed`，附带该组允许的 method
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
pub const max_allowed: usize = @typeInfo(Method).@"enum".field_names.len;
pub const max_allow_bytes: usize = blk: {
    var len: usize = (max_allowed - 1) * 2;
    for (@typeInfo(Method).@"enum".field_names) |name| len += name.len;
    break :blk len;
};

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
        for (self.order, 0..) |idx, i| {
            const first = &self.entries[idx];
            const hit = pattern.matchSegments(first.segments, path, params_out) orelse continue;

            // 排序使同形路由相邻，且组内的 method 顺序固定。
            var n: usize = 0;
            for (self.order[i..]) |candidate_idx| {
                const candidate = &self.entries[candidate_idx];
                if (!declaration.segmentShapeEqual(first.segments, candidate.segments)) break;
                if (candidate.method == method) {
                    const bound = if (candidate == first) hit else pattern.matchSegments(candidate.segments, path, params_out).?;
                    return .{
                        .kind = .found,
                        .entry = candidate,
                        .params = bound.params,
                        .template = candidate.template,
                    };
                }
                if (n < allowed_out.len) {
                    allowed_out[n] = candidate.method;
                    n += 1;
                }
            }
            return .{
                .kind = .method_not_allowed,
                .params = hit.params,
                .allowed = allowed_out[0..n],
                .template = first.template,
            };
        }
        return .{ .kind = .not_found };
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
