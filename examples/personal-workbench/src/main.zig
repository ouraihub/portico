const std = @import("std");
const portico = @import("portico");

const css = "text/css; charset=utf-8";
const Controller = struct {
    pub const routes = .{
        portico.get("/", index),
        portico.get("/personal-workbench", page),
        portico.get("/assets/tokens.css", portico.Embedded(css, @embedFile("assets/tokens.css")).serve),
        portico.get("/assets/app.css", portico.Embedded(css, @embedFile("assets/app.css")).serve),
        portico.get("/assets/app.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("assets/app.js")).serve),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("assets/licenses.txt")).serve),
    };

    fn index() portico.Error!portico.SeeOther {
        return portico.SeeOther.init("/personal-workbench");
    }

    fn page() portico.Html(.ok) {
        return .{ .value = @embedFile("workbench.html") };
    }
};

const App = portico.App(.{}, portico.collectRoutes(.{}, &.{Controller}));

pub fn main(init: std.process.Init) !void {
    const port = if (init.environ_map.get("PORTICO_PREVIEW_PORT")) |value|
        try std.fmt.parseInt(u16, value, 10)
    else
        8086;
    var app = try App.init(init, .{ .port = port });
    defer app.deinit();
    try app.run();
}
