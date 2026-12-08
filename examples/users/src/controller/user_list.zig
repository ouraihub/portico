const std = @import("std");
const domain = @import("domain");

/// 为 API 和页面构造同一份分页 VO；记录及其字符串由请求分配器持有。
pub fn load(
    svc: anytype,
    q: domain.UserPageQuery,
    allocator: std.mem.Allocator,
) std.mem.Allocator.Error!domain.UserPageVo {
    const query = q.normalized();
    const rows = try allocator.alloc(domain.User, query.page_size);
    const result = try svc.page(query, rows, allocator);
    return result.map(domain.UserVo, allocator, domain.UserVo.from);
}
