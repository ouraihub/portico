//! In-memory request throughput, including parsing, dispatch, and response serialization.
const std = @import("std");
const portico = @import("portico");

const Ctrl = struct {
    pub const routes = .{
        portico.get("/json", json),
        portico.get("/small", small),
        portico.get("/large", large),
    };
    fn json() portico.json(struct { id: u32 }) {
        return .{ .value = .{ .id = 7 } };
    }
    fn small() []const u8 {
        return "0123456789";
    }
    fn large() []const u8 {
        const data: [1024]u8 = @splat('x');
        return &data;
    }
};
const spec: portico.Spec = .{};
const App = portico.App(spec, portico.collectRoutes(spec, &.{Ctrl}));
const Case = struct { path: []const u8, body: []const u8 };

fn serve(app: *App, allocator: std.mem.Allocator, comptime c: Case, rounds: usize) !void {
    var arena: std.heap.ArenaAllocator = .init(allocator);
    defer arena.deinit();
    for (0..rounds) |_| {
        const raw = try app.handleRaw(arena.allocator(), "GET " ++ c.path ++ " HTTP/1.1\r\nhost: bench\r\nconnection: close\r\n\r\n");
        const head_end = std.mem.indexOf(u8, raw, "\r\n\r\n") orelse return error.InvalidResponse;
        if (!std.mem.startsWith(u8, raw, "HTTP/1.1 200 ") or !std.mem.eql(u8, raw[head_end + 4 ..], c.body)) return error.InvalidResponse;
        if (!arena.reset(.{ .retain_with_limit = 64 * 1024 })) return error.OutOfMemory;
    }
}

const json_case: Case = .{ .path = "/json", .body = "{\"id\":7}" };

fn worker(app: *App, allocator: std.mem.Allocator, failed: *std.atomic.Value(bool), ready: *std.Io.Event, io: std.Io, rounds: usize) void {
    ready.waitUncancelable(io);
    serve(app, allocator, json_case, rounds) catch failed.store(true, .monotonic);
}

fn report(io: std.Io, start: std.Io.Clock.Timestamp, name: []const u8, requests: usize) void {
    const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(io, .awake));
    std.debug.print("request.{s} requests={d} ns/request={d}\n", .{ name, requests, @divTrunc(elapsed.raw.toNanoseconds(), requests) });
}

pub fn main(init: std.process.Init) !void {
    var app = try App.init(init, .{ .port = 0 });
    defer app.deinit();
    const gpa = std.heap.page_allocator;
    inline for (comptime [_]Case{ json_case, .{ .path = "/small", .body = Ctrl.small() }, .{ .path = "/large", .body = Ctrl.large() } }) |c| {
        const start = std.Io.Clock.Timestamp.now(init.io, .awake);
        try serve(&app, gpa, c, 10_000);
        report(init.io, start, c.path[1..], 10_000);
    }

    var group: std.Io.Group = .init;
    var failed: std.atomic.Value(bool) = .init(false);
    var ready: std.Io.Event = .unset;
    defer group.cancel(init.io);
    errdefer ready.set(init.io);
    for (0..100) |_| try group.concurrent(init.io, worker, .{ &app, gpa, &failed, &ready, init.io, 200 });
    const start = std.Io.Clock.Timestamp.now(init.io, .awake);
    ready.set(init.io);
    try group.await(init.io);
    if (failed.load(.monotonic)) return error.InvalidResponse;
    report(init.io, start, "json.100-workers", 20_000);
}
