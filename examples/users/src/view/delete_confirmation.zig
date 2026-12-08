//! 确认与过期记录提示。GET 只渲染；只有明确提交表单才执行删除。
const domain = @import("domain");
const html = @import("html.zig");

pub const Confirmation = struct {
    id: domain.UserId,
    user: ?domain.UserVo,
    query: domain.UserPageQuery,
};

pub fn render(w: anytype, props: Confirmation) !void {
    try html.begin(w, "确认删除用户");
    if (props.user) |user| {
        try w.append("<h1>确认删除用户</h1><p>将永久删除 <strong>");
        try html.escape(w, user.name);
        try w.append("</strong>（");
        try html.escape(w, user.email);
        try html.numbers(
            w,
            "<form method=\"post\" action=\"/users/{d}/delete?page={d}&amp;page_size={d}\"><div class=\"actions\">",
            .{ props.id, props.query.page, props.query.page_size },
        );
        try html.numbers(
            w,
            "<a href=\"/users?page={d}&amp;page_size={d}#delete-{d}\">取消</a>",
            .{ props.query.page, props.query.page_size, props.id },
        );
        try w.append("<button type=\"submit\">确认删除</button></div></form>");
    } else {
        try w.append("<h1>用户已不存在</h1><p>没有执行删除操作。</p>");
        try w.append("<p><a href=\"/users\">返回用户列表</a></p>");
    }
    try html.end(w);
}
