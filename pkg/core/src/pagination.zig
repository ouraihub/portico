const std = @import("std");

/// 分页查询。controller 从 query string 绑定，原样传给 service 与 dao。
///
/// 页码从 1 开始。上限是常量而不是字段：字段会被 query string 绑定，
/// 放成字段等于让调用方自己决定上限。
pub const PageQuery = struct {
    page: u32 = 1,
    page_size: u32 = default_page_size,

    pub const default_page_size: u32 = 20;
    pub const max_page_size: u32 = 100;

    /// 夹紧非法值：页码 0 视为 1，页大小 0 取默认值，超过上限取上限。
    pub fn normalized(self: PageQuery) PageQuery {
        return .{
            .page = @max(self.page, 1),
            .page_size = if (self.page_size == 0) default_page_size else @min(self.page_size, max_page_size),
        };
    }

    /// 本页第一条记录的下标。先归一化，调用方不必关心非法值。
    pub fn offset(self: PageQuery) usize {
        const q = self.normalized();
        return (@as(usize, q.page) - 1) * q.page_size;
    }
};

/// 分页结果。dao 返回 `PageResult(Entity)`，controller 用 `map` 转成 `PageResult(Vo)`。
pub fn PageResult(comptime T: type) type {
    return struct {
        const Self = @This();

        records: []const T,
        total: usize,
        page: u32,
        page_size: u32,

        pub fn totalPages(self: Self) usize {
            if (self.page_size == 0) return 0;
            return (self.total + self.page_size - 1) / self.page_size;
        }

        pub fn hasNext(self: Self) bool {
            return self.page < self.totalPages();
        }

        pub fn hasPrevious(self: Self) bool {
            return self.page > 1;
        }

        /// 逐条转换记录，分页元数据原样保留。`f` 形如 `fn (T) U`；结果分配在 `allocator`。
        pub fn map(
            self: Self,
            comptime U: type,
            allocator: std.mem.Allocator,
            comptime f: fn (T) U,
        ) std.mem.Allocator.Error!PageResult(U) {
            const out = try allocator.alloc(U, self.records.len);
            for (self.records, out) |r, *o| o.* = f(r);
            return .{ .records = out, .total = self.total, .page = self.page, .page_size = self.page_size };
        }
    };
}
