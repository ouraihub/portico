//! 用户列表的纯 HTML 视图；不访问 HTTP 请求、Service 或 DAO。
const domain = @import("domain");
const portico = @import("portico");

const html = @import("html.zig");
const registration = @import("registration.zig");
const deletion = @import("delete_confirmation.zig");

pub const assets = struct {
    pub const stylesheet = @embedFile("styles/users.css");
    pub const tokens = @embedFile("styles/tokens.css");
    pub const theme_script = @embedFile("styles/theme.js");
    pub const components = @embedFile("styles/generated/users-components.js");
    pub const component_licenses = @embedFile("styles/dialog/ui/LICENSE") ++
        "\n" ++ @embedFile("styles/generated/licenses.md");
};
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
    try w.append(
        \\<div class="mb-7 flex flex-col gap-2 sm:mb-9">
        \\  <p class="eyebrow">Portico / 管理控制台</p>
        \\  <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">用户管理</h1>
        \\  <p class="text-sm leading-relaxed text-muted-foreground">查看用户、注册新账号或移除不再使用的账号。</p>
        \\</div>
    );
    if (props.notice) |notice| try w.append(switch (notice) {
        .registered => "<p class=\"mb-5 rounded-panel bg-accent px-4 py-3 text-sm text-primary\" role=\"status\">用户已注册。</p>",
        .deleted => "<p class=\"mb-5 rounded-panel bg-accent px-4 py-3 text-sm text-primary\" role=\"status\">用户已删除。</p>",
    });
    const page = props.page;
    try w.append(
        \\<div class="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        \\<section class="card" aria-labelledby="list-heading">
        \\<div class="card-header list-header">
        \\  <div><h2 id="list-heading" class="card-title">用户列表</h2><p class="card-copy">查看当前已注册的账号。</p></div>
    );
    try html.numbers(w, "<span class=\"badge\">共 {d} 位用户 · 第 {d} 页</span></div>", .{ page.total, page.page });
    if (page.records.len != 0) {
        try w.append(
            \\<table id="users-table" class="records" aria-labelledby="list-heading"><thead><tr>
            \\<th scope="col">ID</th><th scope="col">姓名</th><th scope="col">邮箱</th>
            \\<th scope="col">操作</th>
            \\</tr></thead><tbody>
        );
        for (page.records) |user| try renderRow(w, user, page);
        try w.append("</tbody></table>");
    } else {
        try w.append("<div class=\"mx-5 mb-5 rounded-panel border border-dashed border-line bg-canvas px-4 py-9 text-center\">");
        try w.append(if (page.total == 0)
            "<p class=\"font-medium\">暂无用户。</p><p class=\"card-copy mt-1\">通过注册表单添加第一位用户。</p>"
        else
            "<p class=\"font-medium\">此页没有用户。</p>");
        try w.append("</div>");
    }
    try renderPagination(w, page);
    try w.append("</section>");
    try registration.render(w, props.form);
    try w.append("</div>");
    if (page.records.len != 0) try w.append("<div id=\"delete-dialog\"></div>");
    try w.append("<script type=\"module\" src=\"/users/assets/users-components.js\"></script>");
    try html.end(w);
}

fn renderRow(w: anytype, user: domain.UserVo, page: domain.UserPageVo) !void {
    try html.numbers(w, "<tr><td>{d}</td><td>", .{user.id});
    try portico.html.escape(w, user.name);
    try w.append("</td><td>");
    try portico.html.escape(w, user.email);
    try html.numbers(
        w,
        "</td><td><a class=\"button button-ghost\" id=\"delete-{d}\" href=\"/users/{d}/delete?page={d}&amp;page_size={d}\" data-delete-name=\"",
        .{ user.id, user.id, page.page, page.page_size },
    );
    try portico.html.escape(w, user.name);
    try w.append("\" aria-label=\"删除 ");
    try portico.html.escape(w, user.name);
    try w.append("\">删除</a></td></tr>\n");
}

fn renderPagination(w: anytype, page: domain.UserPageVo) !void {
    if (!page.hasPrevious() and !page.hasNext()) return;
    try w.append("<nav class=\"flex flex-wrap justify-end gap-2 border-t border-line px-4 py-3\" aria-label=\"分页\">");
    if (page.page > 1 and page.records.len == 0) {
        try pageLink(w, "返回第一页", 1, page.page_size);
    } else if (page.hasPrevious()) {
        try pageLink(w, "上一页", page.page - 1, page.page_size);
    }
    if (page.hasNext()) try pageLink(w, "下一页", page.page + 1, page.page_size);
    try w.append("</nav>");
}

fn pageLink(w: anytype, comptime label: []const u8, page: u32, page_size: u32) !void {
    try html.numbers(
        w,
        "<a class=\"button button-outline\" href=\"/users?page={d}&amp;page_size={d}\">" ++ label ++ "</a>",
        .{ page, page_size },
    );
}
