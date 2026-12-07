//! 测试工具：在内存里驱动完整请求链路，不开端口、不起线程。
//!
//! 依赖方向：testing → app → {server, router, ...}。
//!
//! 用法：
//! ```zig
//! const t = portico.testing;
//! var tc = try t.Client(App).init(testing.allocator);
//! defer tc.deinit();
//!
//! const res = try tc.get("/users/42");
//! try testing.expectEqual(@as(u16, 200), res.status);
//! try testing.expectEqualStrings("ann", res.json().get("name").?.string);
//! ```
//!
//! 链路与生产一致：`receiveHead` → 路由匹配 → 中间件 → handler → 响应。

const std = @import("std");
const base = @import("base");

pub const Method = std.http.Method;

/// 解析后的响应。
pub const Response = struct {
    status: u16,
    /// 原始头区（小写名）。用 `header()` 取值。
    head_raw: []const u8,
    body: []const u8,
    allocator: std.mem.Allocator,

    pub fn deinit(self: *Response) void {
        self.allocator.free(self.head_raw);
        self.allocator.free(self.body);
        self.* = undefined;
    }

    /// 按名字取响应头（不区分大小写）。
    pub fn header(self: Response, name: []const u8) ?[]const u8 {
        var it = std.mem.splitSequence(u8, self.head_raw, "\r\n");
        while (it.next()) |line| {
            const colon = std.mem.indexOfScalar(u8, line, ':') orelse continue;
            const key = std.mem.trim(u8, line[0..colon], " ");
            if (!std.ascii.eqlIgnoreCase(key, name)) continue;
            return std.mem.trim(u8, line[colon + 1 ..], " ");
        }
        return null;
    }

    /// 把 body 按 JSON 解析。调用方负责 `parsed.deinit()`。
    pub fn json(self: Response) !std.json.Parsed(std.json.Value) {
        return std.json.parseFromSlice(std.json.Value, self.allocator, self.body, .{});
    }
};

/// 请求构造。
pub const Request = struct {
    method: Method = .GET,
    path: []const u8 = "/",
    headers: []const [2][]const u8 = &.{},
    body: []const u8 = "",
    /// 是否带 Content-Length（有 body 时自动加）。
    auto_content_length: bool = true,
};

/// 一站式测试夹具：Io、环境变量表、进程 arena、App 实例与客户端。
///
/// 自引用（`client` 指向 `app`），因此必须原地初始化：
/// ```zig
/// var t: portico.testing.TestApp(App) = undefined;
/// try t.init(testing.allocator, .{}, .{});
/// defer t.deinit();
/// var res = try t.client.get("/");
/// ```
/// 端口强制为 0；请求经 `handleRaw` 在内存中处理，不占用端口、不起线程。
pub fn TestApp(comptime App: type) type {
    return struct {
        const Self = @This();

        threaded: std.Io.Threaded,
        environ_map: std.process.Environ.Map,
        arena: std.heap.ArenaAllocator,
        app: App,
        client: Client(App),

        pub fn init(self: *Self, gpa: std.mem.Allocator, opts: base.Options, cfg: App.Config) !void {
            self.threaded = .init(gpa, .{});
            errdefer self.threaded.deinit();
            self.environ_map = .init(gpa);
            errdefer self.environ_map.deinit();
            self.arena = .init(gpa);
            errdefer self.arena.deinit();

            var server_opts = opts;
            server_opts.port = 0;
            self.app = try App.initWith(self.proc(gpa), server_opts, cfg);
            self.client = Client(App).init(gpa, &self.app);
        }

        pub fn deinit(self: *Self) void {
            self.app.deinit();
            self.arena.deinit();
            self.environ_map.deinit();
            self.threaded.deinit();
            self.* = undefined;
        }

        fn proc(self: *Self, gpa: std.mem.Allocator) std.process.Init {
            return .{
                .gpa = gpa,
                .arena = &self.arena,
                .io = self.threaded.io(),
                .environ_map = &self.environ_map,
                .preopens = .empty,
                // App 只读 gpa/arena/io/environ_map；命令行经 LoadOptions.args 显式传入
                .minimal = undefined,
            };
        }
    };
}

/// 把一个具体 App 类型包成易用的测试客户端。
pub fn Client(comptime App: type) type {
    return struct {
        const Self = @This();

        allocator: std.mem.Allocator,
        app: *App,

        /// 用已构造好的 app 初始化（app 由调用方管理生命周期）。
        pub fn init(allocator: std.mem.Allocator, app: *App) Self {
            return .{ .allocator = allocator, .app = app };
        }

        pub fn get(self: *Self, path: []const u8) !Response {
            return self.send(.{ .path = path });
        }

        pub fn post(self: *Self, path: []const u8, body: []const u8) !Response {
            return self.send(.{
                .method = .POST,
                .path = path,
                .body = body,
                .headers = &.{.{ "content-type", "application/json" }},
            });
        }

        pub fn put(self: *Self, path: []const u8, body: []const u8) !Response {
            return self.send(.{
                .method = .PUT,
                .path = path,
                .body = body,
                .headers = &.{.{ "content-type", "application/json" }},
            });
        }

        pub fn delete(self: *Self, path: []const u8) !Response {
            return self.send(.{ .method = .DELETE, .path = path });
        }

        /// 发送任意请求。
        pub fn send(self: *Self, req: Request) !Response {
            var arena: std.heap.ArenaAllocator = .init(self.allocator);
            defer arena.deinit();

            const raw = try buildRequest(arena.allocator(), req);
            const response_bytes = try self.app.handleRaw(arena.allocator(), raw);

            return parseResponse(self.allocator, response_bytes);
        }
    };
}

fn buildRequest(arena: std.mem.Allocator, req: Request) ![]const u8 {
    var buf: std.ArrayList(u8) = .empty;

    try buf.print(arena, "{s} {s} HTTP/1.1\r\nhost: test\r\n", .{
        @tagName(req.method), req.path,
    });

    var has_content_length = false;
    for (req.headers) |h| {
        try buf.print(arena, "{s}: {s}\r\n", .{ h[0], h[1] });
        if (std.ascii.eqlIgnoreCase(h[0], "content-length")) has_content_length = true;
    }

    if (req.body.len > 0 and req.auto_content_length and !has_content_length) {
        try buf.print(arena, "content-length: {d}\r\n", .{req.body.len});
    }

    try buf.appendSlice(arena, "connection: close\r\n\r\n");
    if (req.body.len > 0) try buf.appendSlice(arena, req.body);

    return buf.items;
}

fn parseResponse(allocator: std.mem.Allocator, raw: []const u8) !Response {
    const head_end = std.mem.indexOf(u8, raw, "\r\n\r\n") orelse return error.InvalidResponse;

    const head = raw[0..head_end];
    const body_start = head_end + 4;

    // 状态行：`HTTP/1.1 200 OK`
    var it = std.mem.splitScalar(u8, head, ' ');
    _ = it.next();
    const status_text = it.next() orelse return error.InvalidResponse;
    const status = try std.fmt.parseInt(u16, status_text, 10);

    // 头区去掉状态行，只留字段
    const fields_start = std.mem.indexOf(u8, head, "\r\n") orelse head.len;
    const fields = if (fields_start < head.len) head[fields_start + 2 ..] else "";

    return .{
        .status = status,
        .head_raw = try allocator.dupe(u8, fields),
        .body = try allocator.dupe(u8, raw[body_start..]),
        .allocator = allocator,
    };
}

// ---------------------------------------------------------------------------

const testing = std.testing;

test "response header lookup is case insensitive" {
    const raw = "HTTP/1.1 200 OK\r\ncontent-type: application/json\r\nx-trace-id: abc\r\n\r\n{}";
    var res = try parseResponse(testing.allocator, raw);
    defer res.deinit();

    try testing.expectEqual(@as(u16, 200), res.status);
    try testing.expectEqualStrings("application/json", res.header("Content-Type").?);
    try testing.expectEqualStrings("abc", res.header("X-Trace-Id").?);
    try testing.expect(res.header("missing") == null);
    try testing.expectEqualStrings("{}", res.body);
}

test "response json parsing" {
    const raw = "HTTP/1.1 200 OK\r\ncontent-type: application/json\r\n\r\n{\"id\":7}";
    var res = try parseResponse(testing.allocator, raw);
    defer res.deinit();

    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqual(@as(i64, 7), parsed.value.object.get("id").?.integer);
}

test "build request includes content length for body" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    const raw = try buildRequest(arena.allocator(), .{
        .method = .POST,
        .path = "/x",
        .body = "abc",
        .headers = &.{.{ "content-type", "application/json" }},
    });

    try testing.expect(std.mem.indexOf(u8, raw, "POST /x HTTP/1.1") != null);
    try testing.expect(std.mem.indexOf(u8, raw, "content-length: 3") != null);
    try testing.expect(std.mem.endsWith(u8, raw, "abc"));
}

test "build request without body has no content length" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    const raw = try buildRequest(arena.allocator(), .{ .path = "/health" });
    try testing.expect(std.mem.indexOf(u8, raw, "content-length") == null);
}

test "malformed response is rejected" {
    try testing.expectError(error.InvalidResponse, parseResponse(testing.allocator, "garbage"));
}
