//! 示例：路由 + 依赖注入 + 提取器 + 返回值分派。
const std = @import("std");
const portico = @import("portico");

const User = struct {
    id: u64,
    name: []const u8,
};

const CreateUser = struct {
    name: []const u8,
};

const Page = struct {
    page: u32 = 1,
    size: u32 = 20,
};

/// 统计请求数的 Bean。
const Counter = struct {
    total: u64 = 0,
    pub fn init() Counter {
        return .{};
    }
    pub fn bump(self: *Counter) u64 {
        self.total += 1;
        return self.total;
    }
};

const UserService = struct {
    counter: *Counter,
    pub fn init(counter: *Counter) UserService {
        return .{ .counter = counter };
    }
};

// handler：注入 Bean + 提取路径参数 + 返回 JSON
fn showUser(
    svc: *UserService,
    id: portico.Path(u64),
) portico.Error!portico.json(User) {
    _ = svc.counter.bump();
    return .{ .value = .{ .id = id.value, .name = "ann" } };
}

fn listUsers(svc: *UserService, page: portico.Query(Page)) portico.Error!portico.json(struct {
    page: u32,
    size: u32,
    total: u64,
}) {
    return .{ .value = .{
        .page = page.value.page,
        .size = page.value.size,
        .total = svc.counter.total,
    } };
}

fn createUser(svc: *UserService, body: portico.Json(CreateUser)) portico.Error!portico.Created(portico.json(User)) {
    _ = svc.counter.bump();
    return .{ .value = .{ .value = .{ .id = 1, .name = body.value.name } } };
}

fn health() portico.Text(.ok) {
    return .{ .value = "ok" };
}

fn notFound() portico.Error!void {
    return error.NotFound;
}

const UserController = struct {
    pub const prefix = "/api/users";
    pub const routes = .{
        portico.get("", listUsers),
        portico.post("", createUser),
        portico.get("/{id}", showUser),
    };
};

const HealthController = struct {
    pub const routes = .{
        portico.get("/health", health),
        portico.get("/always-missing", notFound),
    };
};

const beans = [_]type{ Counter, UserService };
const routes = portico.collectRoutes(.{ .beans = &beans }, &.{ UserController, HealthController });
const middleware = [_]type{ portico.mw.TraceId, portico.mw.AccessLog };
const App = portico.App(.{
    .beans = &beans,
    .middleware = &middleware,
}, routes);

pub fn main(init: std.process.Init) !void {
    var app = try App.init(init, .{ .host = "127.0.0.1", .port = 8080 });
    defer app.deinit();

    // 结构化日志写 stderr；平台侧收集
    var stderr_buf: [4096]u8 = undefined;
    var stderr_writer = std.Io.File.stderr().writer(init.io, &stderr_buf);
    var sink = portico.log.WriterSink.init(init.io, &stderr_writer.interface);
    app.withLogSink(sink.sink());

    try app.run();
}

// --- 端到端测试：内存驱动完整链路（路由 → 中间件 → 提取器 → handler → 响应）---

const testing = std.testing;
const Client = portico.testing.Client(App);

fn withApp(comptime body: fn (*Client) anyerror!void) !void {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try App.init(.{
        .gpa = testing.allocator,
        .arena = &arena,
        .io = threaded.io(),
        .environ_map = &environ_map,
        .minimal = undefined,
        .preopens = undefined,
    }, .{ .port = 0 });
    defer app.deinit();

    var client = Client.init(testing.allocator, &app);
    try body(&client);
}

test "GET path param returns json" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var res = try c.get("/api/users/42");
            defer res.deinit();
            try testing.expectEqual(@as(u16, 200), res.status);
            try testing.expectEqualStrings("application/json", res.header("content-type").?);

            var parsed = try res.json();
            defer parsed.deinit();
            try testing.expectEqual(@as(i64, 42), parsed.value.object.get("id").?.integer);
            try testing.expectEqualStrings("ann", parsed.value.object.get("name").?.string);
        }
    }.run);
}

test "trace id header is set by middleware" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var res = try c.get("/health");
            defer res.deinit();
            try testing.expectEqual(@as(u16, 200), res.status);
            try testing.expectEqualStrings("ok", res.body);
            try testing.expectEqual(@as(usize, 32), res.header("x-trace-id").?.len);
        }
    }.run);
}

test "query defaults and overrides" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var res = try c.get("/api/users?page=3");
            defer res.deinit();
            try testing.expectEqual(@as(u16, 200), res.status);
            var parsed = try res.json();
            defer parsed.deinit();
            try testing.expectEqual(@as(i64, 3), parsed.value.object.get("page").?.integer);
            try testing.expectEqual(@as(i64, 20), parsed.value.object.get("size").?.integer);
        }
    }.run);
}

test "POST json body returns 201" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var res = try c.post("/api/users", "{\"name\":\"bob\"}");
            defer res.deinit();
            try testing.expectEqual(@as(u16, 201), res.status);
            var parsed = try res.json();
            defer parsed.deinit();
            try testing.expectEqualStrings("bob", parsed.value.object.get("name").?.string);
        }
    }.run);
}

test "bean state persists across requests" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var a = try c.get("/api/users/1");
            a.deinit();
            var b = try c.post("/api/users", "{\"name\":\"x\"}");
            b.deinit();

            var res = try c.get("/api/users");
            defer res.deinit();
            var parsed = try res.json();
            defer parsed.deinit();
            try testing.expectEqual(@as(i64, 2), parsed.value.object.get("total").?.integer);
        }
    }.run);
}

test "error paths: 400 bad path param, 404, 405, 415" {
    try withApp(struct {
        fn run(c: *Client) !void {
            {
                var res = try c.get("/api/users/abc");
                defer res.deinit();
                try testing.expectEqual(@as(u16, 400), res.status);
            }
            {
                var res = try c.get("/nope");
                defer res.deinit();
                try testing.expectEqual(@as(u16, 404), res.status);
            }
            {
                var res = try c.get("/always-missing");
                defer res.deinit();
                try testing.expectEqual(@as(u16, 404), res.status);
                var parsed = try res.json();
                defer parsed.deinit();
                try testing.expectEqualStrings("not_found", parsed.value.object.get("code").?.string);
            }
            {
                var res = try c.delete("/health");
                defer res.deinit();
                try testing.expectEqual(@as(u16, 405), res.status);
                try testing.expect(res.header("allow") != null);
            }
            {
                var res = try c.send(.{
                    .method = .POST,
                    .path = "/api/users",
                    .body = "name=bob",
                    .headers = &.{.{ "content-type", "text/plain" }},
                });
                defer res.deinit();
                try testing.expectEqual(@as(u16, 415), res.status);
            }
        }
    }.run);
}

test "malformed json body returns 400" {
    try withApp(struct {
        fn run(c: *Client) !void {
            var res = try c.post("/api/users", "{not json");
            defer res.deinit();
            try testing.expectEqual(@as(u16, 400), res.status);
        }
    }.run);
}
