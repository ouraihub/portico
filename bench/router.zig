//! 路由匹配微基准。运行：`zig build bench`。
const std = @import("std");
const router = @import("router");

const entries = [_]router.declaration.Entry{};

pub fn main() !void {
    var threaded: std.Io.Threaded = .init(std.heap.page_allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var table = try router.Table.init(std.heap.page_allocator, &entries);
    defer table.deinit();

    const rounds: u64 = 1_000_000;
    const start = std.Io.Clock.Timestamp.now(io, .awake);
    var hits: u64 = 0;
    for (0..rounds) |_| {
        var params: [router.table.max_params]router.pattern.Param = undefined;
        var allowed: [router.table.max_allowed]std.http.Method = undefined;
        if (table.match(.GET, "/users/42", &params, &allowed).kind == .found) hits += 1;
    }
    const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(io, .awake));
    std.debug.print("router.match rounds={d} hits={d} elapsed_ms={d}\n", .{
        rounds, hits, elapsed.raw.toMilliseconds(),
    });
}
