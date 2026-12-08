//! HTML 页面骨架与转义；纯字符串写入，不接触请求和数据库。

pub fn begin(w: anytype, comptime title: []const u8) !void {
    try w.append(
        \\<!doctype html>
        \\<html lang="zh-CN">
        \\<head>
        \\<meta charset="utf-8">
        \\<meta name="viewport" content="width=device-width, initial-scale=1">
    ++ "<title>" ++ title ++ "</title>" ++
        \\<style>
        \\body { font: 1rem/1.6 system-ui, sans-serif; margin: 0; color-scheme: light dark; }
        \\main { max-width: 55rem; margin: 3rem auto; padding: 0 1rem; }
        \\table { border-collapse: collapse; table-layout: fixed; width: 100%; }
        \\th:nth-child(1) { width: 12%; }
        \\th:nth-child(2) { width: 24%; }
        \\th:nth-child(4) { width: 18%; }
        \\th, td { text-align: left; padding: .6rem; border-bottom: 1px solid GrayText;
        \\  overflow-wrap: anywhere; }
        \\nav, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
        \\nav { margin-top: 1rem; }
        \\input, button { font: inherit; padding: .35rem .5rem; }
        \\label, input { display: block; }
        \\input { width: min(100%, 25rem); box-sizing: border-box; }
        \\[aria-invalid=true] { border: 2px solid currentColor; }
        \\.notice, .error { border-inline-start: 3px solid currentColor; padding-inline: .6rem; }
        \\</style>
        \\</head><body><main>
    );
}

pub fn end(w: anytype) !void {
    try w.append("</main></body></html>\n");
}

/// 格式串来自源码，参数为数字；不用于用户输入字符串。
pub fn numbers(w: anytype, comptime fmt: []const u8, args: anytype) !void {
    try w.body.print(w.allocator, fmt, args);
}

/// 用于 HTML 文本节点与双引号包裹的普通属性，不用于 URL 或脚本。
pub fn escape(w: anytype, text: []const u8) !void {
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
