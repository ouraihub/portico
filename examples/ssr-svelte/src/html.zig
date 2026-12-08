const std = @import("std");
const portico = @import("portico");

const Buffer = struct {
    allocator: std.mem.Allocator,
    bytes: std.ArrayList(u8) = .empty,

    pub fn append(self: *Buffer, text: []const u8) !void {
        try self.bytes.appendSlice(self.allocator, text);
    }
};

pub fn page(allocator: std.mem.Allocator, density: []const u8) ![]const u8 {
    var w: Buffer = .{ .allocator = allocator };
    try w.append(
        \\<!doctype html>
        \\<html lang="en">
        \\<head>
        \\  <meta charset="utf-8">
        \\  <meta name="viewport" content="width=device-width, initial-scale=1">
        \\  <title>Display density</title>
        \\  <link rel="stylesheet" href="/assets/tokens.css">
        \\  <link rel="stylesheet" href="/assets/app.css">
        \\</head>
        \\<body><main class="shell">
        \\  <header class="page-header">
        \\    <div>
        \\      <p class="eyebrow">Portico starter</p>
        \\      <h1>Display density</h1>
        \\      <p class="lede">Choose how much space to leave between items. The setting applies to this URL only.</p>
        \\    </div>
        \\    <div id="page-appearance"></div>
        \\  </header>
        \\  <nav class="actions" aria-label="Template demos">
        \\    <a class="gallery-link" href="/workbench">Daily dashboard</a>
        \\    <a class="gallery-link" href="/components">Component gallery</a>
        \\  </nav>
        \\  <section class="card" aria-labelledby="density-heading">
        \\    <h2 id="density-heading">Spacing preview</h2>
        \\    <p>Current density: <strong id="current-density">
    );
    try portico.html.escape(&w, density);
    try w.append("</strong></p><ul id=\"density-sample\" class=\"sample\" data-density=\"");
    try portico.html.escape(&w, density);
    try w.append(
        \\">
        \\      <li>First item</li><li>Second item</li><li>Third item</li>
        \\    </ul>
        \\    <form id="density-form" method="post" action="/preview">
        \\      <label for="density">Density</label>
        \\      <div class="actions"><select id="density" name="density">
    );
    const compact = std.mem.eql(u8, density, "compact");
    try w.append(if (compact) "<option value=\"default\">Default</option><option value=\"compact\" selected>Compact</option>" else "<option value=\"default\" selected>Default</option><option value=\"compact\">Compact</option>");
    try w.append(
        \\      </select><button class="button" type="submit">Apply density</button></div>
        \\    </form>
        \\    <div id="density-enhanced"></div>
        \\  </section>
        \\</main><script type="module" src="/assets/app.js"></script></body></html>
    );
    return w.bytes.items;
}
