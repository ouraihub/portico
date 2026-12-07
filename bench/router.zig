//! 路由匹配微基准：生产匹配器与同一批模板上的朴素线性扫描。
const std = @import("std");
const router = @import("router");

const templates = [_][]const u8{
    "/health",
    "/api/users",
    "/api/users/{id}",
    "/api/orders/{id}/items",
    "/api/orders/{id}/items/{item_id}",
    "/api/files/{*path}",
};

fn buildEntries() [templates.len]router.declaration.Entry {
    var out: [templates.len]router.declaration.Entry = undefined;
    const H = struct {
        fn h() void {}
    };
    // parsePattern 只接受编译期字面量，这里逐条手写展开
    const seg = struct {
        fn parse(comptime t: []const u8) []const router.pattern.Segment {
            return comptime router.pattern.parsePattern(t);
        }
    };
    out[0] = entry(.GET, "/health", seg.parse("/health"), &H.h);
    out[1] = entry(.GET, "/api/users", seg.parse("/api/users"), &H.h);
    out[2] = entry(.GET, "/api/users/{id}", seg.parse("/api/users/{id}"), &H.h);
    out[3] = entry(.GET, "/api/orders/{id}/items", seg.parse("/api/orders/{id}/items"), &H.h);
    out[4] = entry(.GET, "/api/orders/{id}/items/{item_id}", seg.parse("/api/orders/{id}/items/{item_id}"), &H.h);
    out[5] = entry(.GET, "/api/files/{*path}", seg.parse("/api/files/{*path}"), &H.h);
    return out;
}

fn entry(
    method: std.http.Method,
    comptime template: []const u8,
    segments: []const router.pattern.Segment,
    endpoint: *const anyopaque,
) router.declaration.Entry {
    return .{
        .method = method,
        .template = template,
        .segments = segments,
        .endpoint = @ptrCast(endpoint),
        .type_name = "bench",
        .param_shape = @splat(.unsupported),
        .param_len = 0,
        .param_count = 0,
        .controller = "bench",
        .caller = undefined,
    };
}

const paths = [_][]const u8{
    "/health",
    "/api/users",
    "/api/users/42",
    "/api/orders/7/items",
    "/api/orders/7/items/9",
    "/api/files/a/b/c.txt",
    "/api/missing",
};

pub fn main() !void {
    var threaded: std.Io.Threaded = .init(std.heap.page_allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var entries = buildEntries();
    var table = try router.Table.init(std.heap.page_allocator, &entries);
    defer table.deinit();

    const table_result = measure(io, &table, true);
    const linear_result = measure(io, &table, false);
    const expected_hits = rounds * (paths.len - 1);
    if (table_result != expected_hits or linear_result != expected_hits) return error.UnexpectedHitCount;
}

const rounds = 200_000;

fn measure(io: std.Io, table: *const router.Table, comptime production: bool) usize {
    var hits: usize = 0;
    var params: [router.table.max_params]router.pattern.Param = undefined;
    var allowed: [router.table.max_allowed]std.http.Method = undefined;
    const start = std.Io.Clock.Timestamp.now(io, .awake);
    for (0..rounds) |_| {
        for (paths) |path| {
            const found = if (production)
                table.match(.GET, path, &params, &allowed).kind == .found
            else
                linearMatch(table.entries, path, &params);
            hits += @intFromBool(found);
        }
    }
    const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(io, .awake));
    const lookups = rounds * paths.len;
    std.debug.print("router.{s} lookups={d} hits={d} ns/lookup={d}\n", .{
        if (production) "table" else "linear", lookups, hits, @divTrunc(elapsed.raw.toNanoseconds(), lookups),
    });
    return hits;
}

// 此对照仅用于都是 GET、互不重叠的模板，不实现优先级或 405。
fn linearMatch(entries: []const router.declaration.Entry, path: []const u8, params: []router.pattern.Param) bool {
    for (entries) |route| {
        if (router.pattern.matchSegments(route.segments, path, params) != null) return true;
    }
    return false;
}
