const std = @import("std");
const portico = @import("portico");
const html = @import("html.zig");

const Density = enum { default, compact };
const Preference = struct { density: Density = .default };
const css = "text/css; charset=utf-8";

const Controller = struct {
    pub const routes = .{
        portico.get("/preview", getPreview),
        portico.post("/preview", setPreview),
        portico.get("/preview.json", getJson),
        portico.get("/components", getComponents),
        portico.get("/workbench", getWorkbench),
        portico.get("/assets/app.css", portico.Embedded(css, @embedFile("assets/app.css")).serve),
        portico.get("/assets/tokens.css", portico.Embedded(css, @embedFile("assets/tokens.css")).serve),
        portico.get("/assets/app.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("assets/app.js")).serve),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("assets/licenses.txt")).serve),
    };

    fn getPreview(query: portico.Query(Preference), arena: portico.RequestArena) !portico.Html(.ok) {
        return .{ .value = try html.page(arena.allocator, @tagName(query.value.density)) };
    }

    fn getComponents() portico.Html(.ok) {
        return .{ .value = @embedFile("components.html") };
    }

    fn getWorkbench() portico.Html(.ok) {
        return .{ .value = @embedFile("workbench.html") };
    }

    fn setPreview(form: portico.Form(struct { density: []const u8 })) portico.Error!portico.SeeOther {
        const density = std.meta.stringToEnum(Density, form.value.density) orelse return error.BadRequest;
        return portico.SeeOther.init(switch (density) {
            .default => "/preview?density=default",
            .compact => "/preview?density=compact",
        });
    }

    fn getJson(query: portico.Query(Preference)) portico.json(Preference) {
        return .{ .value = query.value };
    }
};

pub const App = portico.App(.{}, portico.collectRoutes(.{}, &.{Controller}));
