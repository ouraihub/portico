const std = @import("std");
const portico = @import("portico");
const html = @import("html.zig");
const chunks = @import("gallery_chunks").chunks;

const Density = enum { default, compact };
const Preference = struct { density: Density = .default };
const css = "text/css; charset=utf-8";
const js = "text/javascript; charset=utf-8";

const Chunk = struct {
    value: []const u8,
    pub const content_type = js;

    pub fn write(self: @This(), writer: anytype) !void {
        writer.cache_control = "public, max-age=31536000, immutable";
        writer.borrowed_body = self.value;
    }
};

const Controller = struct {
    pub const routes = .{
        portico.get("/preview", getPreview),
        portico.post("/preview", setPreview),
        portico.get("/preview.json", getJson),
        portico.get("/components", getComponents),
        portico.get("/workbench", getWorkbench),
        portico.get("/assets/app.css", portico.Embedded(css, @embedFile("assets/app.css")).serve),
        portico.get("/assets/tokens.css", portico.Embedded(css, @embedFile("assets/tokens.css")).serve),
        portico.get("/assets/app.js", portico.Embedded(js, @embedFile("assets/app.js")).serve),
        portico.get("/assets/chunks/{name}", getChunk),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("assets/licenses.txt")).serve),
    };

    fn getChunk(name: portico.Path([]const u8)) portico.Error!Chunk {
        return .{ .value = chunks.get(name.value) orelse return error.NotFound };
    }

    fn getPreview(query: portico.Query(Preference)) portico.Html(.ok) {
        return .{ .value = html.page(.preview, query.value.density == .compact) };
    }

    fn getComponents() portico.Html(.ok) {
        return .{ .value = html.page(.components, false) };
    }

    fn getWorkbench() portico.Html(.ok) {
        return .{ .value = html.page(.workbench, false) };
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
