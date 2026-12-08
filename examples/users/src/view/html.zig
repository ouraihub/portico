//! HTML 页面骨架与转义；纯字符串写入，不接触请求和数据库。

pub fn begin(w: anytype, comptime title: []const u8) !void {
    try w.append(
        \\<!doctype html>
        \\<html lang="zh-CN">
        \\<head>
        \\<meta charset="utf-8">
        \\<meta name="viewport" content="width=device-width, initial-scale=1">
    ++ "<title>" ++ title ++ " · Portico</title>" ++
        \\<link rel="stylesheet" href="/users/assets/users.css">
        \\<link rel="stylesheet" href="/users/assets/tokens.css">
        \\<script src="/users/assets/theme.js"></script>
        \\</head>
        \\<body class="min-h-screen bg-canvas text-ink antialiased">
        \\<header class="border-b border-line bg-card">
        \\  <div class="shell flex h-16 items-center gap-3">
        \\    <span aria-hidden="true" class="grid size-9 place-items-center rounded-panel bg-primary text-primary-foreground">
        \\      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
        \\        <path d="M3 7 12 3l9 4M5 9h14M7 9v8m5-8v8m5-8v8M4 21h16M5 18h14"/>
        \\      </svg>
        \\    </span>
        \\    <span class="text-sm font-semibold tracking-tight">Portico</span>
        \\    <div class="ml-auto" hidden>
        \\      <label for="theme-picker" class="sr-only">主题</label>
        \\      <select id="theme-picker" class="control">
        \\        <option value="forest">森林绿</option>
        \\        <option value="graphite">石墨</option>
        \\        <option value="dark">深色</option>
        \\      </select>
        \\    </div>
        \\  </div>
        \\</header>
        \\<main class="shell py-8 sm:py-12">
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
