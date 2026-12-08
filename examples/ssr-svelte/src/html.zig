const View = enum {
    workbench,
    components,
    preview,

    fn label(view: View) []const u8 {
        return switch (view) {
            .workbench => "日常工作台",
            .components => "组件案例",
            .preview => "Zig SSR 示例",
        };
    }

    fn title(view: View) []const u8 {
        return view.label() ++ " · Portico";
    }
};

pub fn page(comptime active: View, compact: bool) []const u8 {
    return if (compact) comptime render(active, true) else comptime render(active, false);
}

fn render(comptime active: View, comptime compact: bool) []const u8 {
    return
    \\<!doctype html>
    \\<html lang="zh-CN">
    \\<head>
    \\  <meta charset="utf-8">
    \\  <meta name="viewport" content="width=device-width, initial-scale=1">
    \\  <link rel="stylesheet" href="/assets/tokens.css">
    \\  <link rel="stylesheet" href="/assets/app.css">
    ++ "\n<title>" ++ active.title() ++ "</title>\n" ++
        \\</head>
        \\<body>
        \\  <div class="dashboard" id="workspace">
        \\    <aside class="dashboard-sidebar">
        \\      <a class="dashboard-brand" href="/workbench"><span aria-hidden="true">P</span><strong>Portico</strong></a>
        \\      <button id="workspace-menu" type="button" aria-controls="workspace-nav" aria-expanded="false" hidden>
    ++ "\n<span>" ++ active.label() ++ "</span> · 菜单\n" ++
        \\      </button>
        \\      <nav id="workspace-nav" aria-label="工作台导航">
    ++ menuLink(.workbench, active, "日常工作台") ++
        \\        <a class="dashboard-section-link" href="/workbench#activity">工作趋势</a>
        \\        <a class="dashboard-section-link" href="/workbench#tasks">今日待办</a>
        \\        <a class="dashboard-section-link" href="/workbench#schedule">今日安排</a>
        \\        <a class="dashboard-section-link" href="/workbench#goals">本周目标</a>
    ++ menuLink(.components, active, "组件案例") ++ menuLink(.preview, active, "Zig SSR 示例") ++
        \\      </nav>
        \\    </aside>
        \\    <main class="dashboard-main">
        \\      <header class="page-header">
        \\        <div id="page-appearance"></div>
        \\      </header>
    ++ panel(.workbench, active, @embedFile("workbench.html")) ++
        panel(.components, active, @embedFile("components.html") ++ "\n<noscript>" ++ @embedFile("assets/catalog.html") ++ "</noscript>") ++
        panel(.preview, active, preview(compact)) ++
        \\    </main>
        \\  </div>
        \\  <script type="module" src="/assets/app.js"></script>
        \\</body>
        \\</html>
    ;
}

fn menuLink(comptime view: View, comptime active: View, comptime label: []const u8) []const u8 {
    return "\n<a href=\"/" ++ @tagName(view) ++ "\"" ++
        (if (view == active) " aria-current=\"page\"" else "") ++ ">" ++ label ++ "</a>\n";
}

fn panel(comptime view: View, comptime active: View, comptime body: []const u8) []const u8 {
    return "\n<div data-panel=\"/" ++ @tagName(view) ++ "\" data-title=\"" ++ view.title() ++ "\"" ++
        (if (view == active) "" else " hidden") ++ ">\n" ++ body ++ "\n</div>\n";
}

fn preview(comptime compact: bool) []const u8 {
    const density = if (compact) "compact" else "default";
    return
    \\<header class="panel-heading">
    \\  <h1 tabindex="-1">显示密度</h1>
    \\  <p class="lede">在浏览器试用列表间距，或提交到 Zig 更新当前地址。</p>
    \\</header>
    \\  <section class="card density-card" aria-labelledby="density-heading">
    \\    <h2 id="density-heading">间距示例</h2>
    \\    <dl class="density-status">
    \\      <div><dt>已应用</dt><dd id="current-density">
    ++ (if (compact) "紧凑" else "默认") ++ "</dd></div>\n" ++
        \\      <div><dt>当前预览</dt><dd id="preview-density" role="status">
    ++ (if (compact) "紧凑" else "默认") ++ "</dd></div>\n" ++
        \\    </dl>
        \\    <ul id="density-sample" class="sample" data-density="
    ++ density ++ "\">\n" ++
        \\      <li>整理本周进度</li><li>准备会议材料</li><li>归档文档与笔记</li>
        \\    </ul>
        \\    <form id="density-form" method="post" action="/preview">
        \\      <label for="density">列表密度</label>
        \\      <div class="actions density-actions"><select id="density" name="density">
    ++ (if (compact)
        "<option value=\"default\">默认</option><option value=\"compact\" selected>紧凑</option>"
    else
        "<option value=\"default\" selected>默认</option><option value=\"compact\">紧凑</option>") ++
        \\      </select><span id="density-enhanced"></span><button class="button" type="submit">提交到服务端</button></div>
        \\    </form>
        \\  </section>
    ;
}
