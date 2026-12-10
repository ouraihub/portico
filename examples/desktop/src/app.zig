//! Routes for the isolated desktop example; no business data or credentials.
const portico = @import("portico");
const std = @import("std");

const desktop = @import("portico_desktop");
const home = @embedFile("assets/index.html");
const html = "text/html; charset=utf-8";
pub const chunks = @import("assets/chunks.zig").chunks;
const Assets = desktop.AssetTable(&([_]desktop.Asset{
    .{ .path = "/", .mime = html, .bytes = home, .cache_control = "no-store" },
    .{ .path = "/workbench/details", .mime = html, .bytes = home, .cache_control = "no-store" },
} ++ chunks));
const Health = portico.EmbeddedWithCache("application/json", "{\"status\":\"ok\"}", "no-store");
const Config = struct { probe_location: []const u8 = "", io: std.Io = .failing };
const Fixture = struct {
    config: Config,
    reads: std.atomic.Value(u32) = .init(0),
    writes: std.atomic.Value(u32) = .init(0),
    redirects: std.atomic.Value(u32) = .init(0),
    release: std.Io.Event = .unset,

    pub fn init(config: Config) Fixture {
        return .{ .config = config };
    }

    pub fn deinit(self: *Fixture) void {
        if (self.config.probe_location.len == 0) return;
        std.debug.print("handler_counts={d}/{d}/{d}\n", .{
            self.reads.load(.monotonic),
            self.writes.load(.monotonic),
            self.redirects.load(.monotonic),
        });
    }
};

const RedirectProbe = struct {
    location: []const u8,
    pub const status_code = std.http.Status.see_other;

    pub fn write(self: RedirectProbe, writer: *portico.ResponseWriter) !void {
        writer.location = self.location;
        writer.cache_control = "no-store";
    }
};

const Controller = struct {
    pub const routes = [_]type{
        portico.get("/api/health", readHealth),
        portico.post("/api/health", writeHealth),
        portico.get("/api/redirect", redirect),
        portico.get("/api/slow", slowHealth),
        portico.post("/probe/release", releaseProbe),
    } ++ Assets.routes(portico);

    fn readHealth(fixture: *Fixture) Health {
        _ = fixture.reads.fetchAdd(1, .monotonic);
        return Health.serve();
    }

    fn writeHealth(fixture: *Fixture, body: portico.Json(struct { value: u8 })) error{BadRequest}!Health {
        if (body.value.value != 7) return error.BadRequest;
        _ = fixture.writes.fetchAdd(1, .monotonic);
        return Health.serve();
    }

    fn redirect(fixture: *Fixture) error{NotFound}!RedirectProbe {
        if (fixture.config.probe_location.len == 0) return error.NotFound;
        _ = fixture.redirects.fetchAdd(1, .monotonic);
        return .{ .location = fixture.config.probe_location };
    }

    fn slowHealth(fixture: *Fixture) error{ NotFound, BadRequest }!Health {
        if (fixture.config.probe_location.len == 0) return error.NotFound;
        std.debug.print("slow_entered\n", .{});
        fixture.release.waitTimeout(fixture.config.io, .{ .duration = .{
            .clock = .awake,
            .raw = .fromSeconds(8),
        } }) catch return error.BadRequest;
        return Health.serve();
    }

    fn releaseProbe(fixture: *Fixture) error{NotFound}!Health {
        if (fixture.config.probe_location.len == 0) return error.NotFound;
        fixture.release.set(fixture.config.io);
        return Health.serve();
    }
};

const spec: portico.Spec = .{ .config = struct { probe: Config = .{} }, .beans = &.{Fixture} };
pub const App = portico.App(spec, portico.collectRoutes(spec, &.{Controller}));

const DevController = struct {
    pub const routes = [_]type{
        portico.get("/api/health", Controller.readHealth),
        portico.post("/api/health", Controller.writeHealth),
    };
};

pub const DevApp = portico.App(spec, portico.collectRoutes(spec, &.{DevController}));

/// The fixture has no credentials or production routes, and serves only the demo DTO.
pub const DevGuard = struct {
    port: u16,
    vite_port: u16,

    pub fn check(context: *const anyopaque, req: *const std.http.Server.Request) ?std.http.Status {
        const self: *const DevGuard = @ptrCast(@alignCast(context));
        if (!std.mem.eql(u8, req.head.target, "/api/health")) return .forbidden;
        var host_buffer: [21]u8 = undefined;
        var origin_buffer: [24]u8 = undefined;
        const host = std.fmt.bufPrint(&host_buffer, "127.0.0.1:{d}", .{self.port}) catch unreachable;
        const origin = std.fmt.bufPrint(&origin_buffer, "http://127.0.0.1:{d}", .{self.vite_port}) catch unreachable;
        var seen_host = false;
        var seen_origin = false;
        var headers = req.iterateHeaders();
        while (headers.next()) |header| {
            if (std.ascii.eqlIgnoreCase(header.name, desktop.security.token_header)) return .forbidden;
            if (std.ascii.eqlIgnoreCase(header.name, "host")) {
                if (seen_host or !std.mem.eql(u8, header.value, host)) return .forbidden;
                seen_host = true;
            } else if (std.ascii.eqlIgnoreCase(header.name, "origin")) {
                if (seen_origin or !std.mem.eql(u8, header.value, origin)) return .forbidden;
                seen_origin = true;
            }
        }
        if (!seen_host or (req.head.method == .POST and !seen_origin)) return .forbidden;
        return null;
    }
};
