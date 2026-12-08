//! 确认与过期记录提示。GET 只渲染；只有明确提交表单才执行删除。
const domain = @import("domain");
const portico = @import("portico");
const html = @import("html.zig");

pub const Confirmation = struct {
    id: domain.UserId,
    user: ?domain.UserVo,
    query: domain.UserPageQuery,
};

pub fn render(w: anytype, props: Confirmation) !void {
    try html.begin(w, "确认删除用户");
    try w.append(
        \\<section class="card mx-auto max-w-lg p-5 sm:p-7">
        \\<div class="mb-4 grid size-11 place-items-center rounded-full bg-danger-subtle text-danger" aria-hidden="true">
        \\  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        \\    <path d="M4 7h16m-2 0-1 13H7L6 7m3 0V4h6v3m-5 3v7m4-7v7"/>
        \\  </svg>
        \\</div>
    );
    if (props.user) |user| {
        try w.append("<h1 class=\"text-xl font-semibold tracking-tight\">确认删除用户</h1><p class=\"card-copy mt-2\">将永久删除 <strong>");
        try portico.html.escape(w, user.name);
        try w.append("</strong>（");
        try portico.html.escape(w, user.email);
        try html.numbers(
            w,
            "<form method=\"post\" action=\"/users/{d}/delete?page={d}&amp;page_size={d}\" class=\"mt-6 flex flex-wrap justify-end gap-2\">",
            .{ props.id, props.query.page, props.query.page_size },
        );
        try html.numbers(
            w,
            "<a class=\"button button-outline\" href=\"/users?page={d}&amp;page_size={d}#delete-{d}\">取消</a>",
            .{ props.query.page, props.query.page_size, props.id },
        );
        try w.append("<button class=\"button button-danger\" type=\"submit\">确认删除</button></form>");
    } else {
        try w.append("<h1 class=\"text-xl font-semibold tracking-tight\">用户已不存在</h1><p class=\"card-copy mt-2\">没有执行删除操作。</p>");
        try w.append("<a class=\"button button-outline mt-6\" href=\"/users\">返回用户列表</a>");
    }
    try w.append("</section>");
    try html.end(w);
}
