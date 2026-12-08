const View = enum {
    workbench,
    components,
    preview,

    fn title(view: View) []const u8 {
        return switch (view) {
            .workbench => "日常工作台 · Portico",
            .components => "组件案例 · Portico",
            .preview => "Zig SSR 示例 · Portico",
        };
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
        \\      <a class="dashboard-brand" href="/workbench"><span aria-hidden="true">P</span><strong>Portico<span>示例工作台</span></strong></a>
        \\      <nav id="workspace-nav" aria-label="工作台导航">
    ++ menuLink(.workbench, active, "日常工作台") ++
        \\        <a class="dashboard-section-link" href="/workbench#activity">工作趋势</a>
        \\        <a class="dashboard-section-link" href="/workbench#tasks">今日待办</a>
        \\        <a class="dashboard-section-link" href="/workbench#schedule">今日安排</a>
        \\        <a class="dashboard-section-link" href="/workbench#goals">本周目标</a>
    ++ menuLink(.components, active, "组件案例与源码") ++ menuLink(.preview, active, "Zig SSR 示例") ++
        \\      </nav>
        \\    </aside>
        \\    <main class="dashboard-main">
        \\      <header class="page-header">
        \\        <p class="eyebrow">Portico · SSR + Svelte</p>
        \\        <div id="page-appearance"></div>
        \\      </header>
    ++ panel(.workbench, active, @embedFile("workbench.html")) ++
        panel(.components, active, @embedFile("components.html")) ++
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
        \\<div lang="en">
        \\  <header class="panel-heading">
        \\    <h1 tabindex="-1">Display density</h1>
        \\    <p class="lede">Choose how much space to leave between items. The setting applies to this URL only.</p>
        \\  </header>
        \\  <section class="card density-card" aria-labelledby="density-heading">
        \\    <h2 id="density-heading">Spacing preview</h2>
        \\    <p>Current density: <strong id="current-density">
    ++ density ++ "</strong></p><ul id=\"density-sample\" class=\"sample\" data-density=\"" ++ density ++ "\">\n" ++
        \\      <li>First item</li><li>Second item</li><li>Third item</li>
        \\    </ul>
        \\    <form id="density-form" method="post" action="/preview">
        \\      <label for="density">Density</label>
        \\      <div class="actions"><select id="density" name="density">
    ++ (if (compact)
        "<option value=\"default\">Default</option><option value=\"compact\" selected>Compact</option>"
    else
        "<option value=\"default\" selected>Default</option><option value=\"compact\">Compact</option>") ++
        \\      </select><button class="button" type="submit">Apply density</button></div>
        \\    </form>
        \\    <div id="density-enhanced"></div>
        \\  </section>
        \\</div>
    ;
}
