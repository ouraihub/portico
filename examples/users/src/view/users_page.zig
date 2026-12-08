//! 用户列表的纯 HTML 视图；不访问 HTTP 请求、Service 或 DAO。
const std = @import("std");
const domain = @import("domain");

/// 将请求级分页 VO 写入响应。用户字符串只进入转义后的 HTML 文本节点。
pub fn render(w: anytype, page: domain.UserPageVo) !void {
    try w.append(
        \\<!doctype html>
        \\<html lang="zh-CN">
        \\<head>
        \\<meta charset="utf-8">
        \\<meta name="viewport" content="width=device-width, initial-scale=1">
        \\<title>用户列表</title>
        \\<style>
        \\body { font: 1rem/1.6 system-ui, sans-serif; margin: 0; color-scheme: light dark; }
        \\main { max-width: 55rem; margin: 3rem auto; padding: 0 1rem; }
        \\table { border-collapse: collapse; width: 100%; }
        \\th, td { text-align: left; padding: .6rem; border-bottom: 1px solid GrayText;
        \\  overflow-wrap: anywhere; }
        \\nav { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem; }
        \\</style>
        \\</head>
        \\<body><main>
        \\<h1>用户列表</h1>
    );
    try appendNumbers(w, "<p>共 {d} 位用户 · 第 {d} 页</p>", .{ page.total, page.page });
    if (page.records.len != 0) {
        try w.append(
            \\<table aria-label="用户列表"><thead><tr>
            \\<th scope="col">ID</th><th scope="col">姓名</th><th scope="col">邮箱</th>
            \\</tr></thead><tbody>
        );
        for (page.records) |user| try renderRow(w, user);
        try w.append("</tbody></table>");
    } else {
        try w.append(if (page.total == 0) "<p>暂无用户。</p>" else "<p>此页没有用户。</p>");
    }
    try renderPagination(w, page);
    try w.append("</main></body></html>\n");
}

fn renderRow(w: anytype, user: domain.UserVo) !void {
    try appendNumbers(w, "<tr><td>{d}</td><td>", .{user.id});
    try appendText(w, user.name);
    try w.append("</td><td>");
    try appendText(w, user.email);
    try w.append("</td></tr>\n");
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
    try appendNumbers(w, "<a href=\"/users?page={d}&amp;page_size={d}\">" ++ label ++ "</a>", .{
        page, page_size,
    });
}

fn appendNumbers(w: anytype, comptime fmt: []const u8, args: anytype) !void {
    var buf: [128]u8 = undefined;
    // 固定模板均少于 88 字节，最多附加两个 20 位整数。
    try w.append(std.fmt.bufPrint(&buf, fmt, args) catch unreachable);
}

fn appendText(w: anytype, text: []const u8) !void {
    var start: usize = 0;
    for (text, 0..) |byte, i| {
        const entity = switch (byte) {
            '&' => "&amp;",
            '<' => "&lt;",
            '>' => "&gt;",
            '"' => "&quot;",
            '\'' => "&#39;",
            else => continue,
        };
        try w.append(text[start..i]);
        try w.append(entity);
        start = i + 1;
    }
    try w.append(text[start..]);
}
