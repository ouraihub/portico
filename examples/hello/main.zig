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
