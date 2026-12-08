//! 用户列表的纯 HTML 视图；不访问 HTTP 请求、Service 或 DAO。
const domain = @import("domain");

const html = @import("html.zig");
const registration = @import("registration.zig");
const deletion = @import("delete_confirmation.zig");

pub const RegistrationForm = registration.Form;
pub const Confirmation = deletion.Confirmation;
pub const renderConfirmation = deletion.render;
pub const Notice = enum { registered, deleted };
pub const List = struct {
    page: domain.UserPageVo,
    form: RegistrationForm = .{},
    notice: ?Notice = null,
};

/// 渲染分页记录与表单。输入仅限当前请求可见的字段。
pub fn render(w: anytype, props: List) !void {
    try html.begin(w, "用户列表");
    try w.append("<h1>用户列表</h1>");
    if (props.notice) |notice| try w.append(switch (notice) {
        .registered => "<p class=\"notice\" role=\"status\">用户已注册。</p>",
        .deleted => "<p class=\"notice\" role=\"status\">用户已删除。</p>",
    });
    const page = props.page;
    try html.numbers(w, "<p>共 {d} 位用户 · 第 {d} 页</p>", .{ page.total, page.page });
    if (page.records.len != 0) {
        try w.append(
            \\<table aria-label="用户列表"><thead><tr>
            \\<th scope="col">ID</th><th scope="col">姓名</th><th scope="col">邮箱</th>
            \\<th scope="col">操作</th>
            \\</tr></thead><tbody>
        );
        for (page.records) |user| try renderRow(w, user, page);
        try w.append("</tbody></table>");
    } else {
        try w.append(if (page.total == 0) "<p>暂无用户。</p>" else "<p>此页没有用户。</p>");
    }
    try renderPagination(w, page);
    try registration.render(w, props.form);
    try html.end(w);
}

fn renderRow(w: anytype, user: domain.UserVo, page: domain.UserPageVo) !void {
    try html.numbers(w, "<tr><td>{d}</td><td>", .{user.id});
    try html.escape(w, user.name);
    try w.append("</td><td>");
    try html.escape(w, user.email);
    try html.numbers(
        w,
        "</td><td><a id=\"delete-{d}\" href=\"/users/{d}/delete?page={d}&amp;page_size={d}\" aria-label=\"删除 ",
        .{ user.id, user.id, page.page, page.page_size },
    );
    try html.escape(w, user.name);
    try w.append("\">删除</a></td></tr>\n");
}

fn renderPagination(w: anytype, page: domain.UserPageVo) !void {
    if (!page.hasPrevious() and !page.hasNext()) return;
    try w.append("<nav aria-label=\"分页\">");
    if (page.page > 1 and page.records.len == 0) {
        try pageLink(w, "返回第一页", 1, page.page_size);
    } else if (page.hasPrevious()) {
        try pageLink(w, "上一页", page.page - 1, page.page_size);
    }
    if (page.hasNext()) try pageLink(w, "下一页", page.page + 1, page.page_size);
    try w.append("</nav>");
}

fn pageLink(w: anytype, comptime label: []const u8, page: u32, page_size: u32) !void {
    try html.numbers(w, "<a href=\"/users?page={d}&amp;page_size={d}\">" ++ label ++ "</a>", .{
        page, page_size,
    });
}
