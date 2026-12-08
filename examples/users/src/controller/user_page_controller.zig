//! 把页面路由的分页参数转成视图输入，不在控制器拼接 HTML。
const domain = @import("domain");
const portico = @import("portico");
const user_list = @import("user_list.zig");
const view = @import("users_view");

const PageResponse = struct {
    props: domain.UserPageVo,
    pub const content_type = "text/html; charset=utf-8";

    pub fn write(self: @This(), writer: anytype) !void {
        try view.render(writer, self.props);
    }
};

/// 用户列表页；与 JSON API 共用 Service，但不经 HTTP 回调 API。
pub fn UserPageController(comptime Service: type) type {
    return struct {
        pub const routes = .{portico.get("/users", show)};

        fn show(
            svc: *Service,
            query: portico.Query(domain.UserPageQuery),
            arena: portico.RequestArena,
        ) !PageResponse {
            return .{ .props = try user_list.load(svc, query.value, arena.allocator) };
        }
    };
}
