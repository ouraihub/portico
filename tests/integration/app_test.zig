const std = @import("std");
const router = @import("router");
const log_mod = @import("log");
const config_mod = @import("config");
const api = @import("app");
const App = api.App;
const collectRoutes = api.collectRoutes;
const Io = std.Io;

const testing = std.testing;

/// 被测 Bean：记录调用次数，供断言注入是否生效。
const Counter = struct {
    calls: u32 = 0,
    pub fn init() Counter {
        return .{};
    }
    pub fn bump(self: *Counter) u32 {
        self.calls += 1;
        return self.calls;
    }
};

fn noopHandler() void {}

/// 带 Bean 形参的 handler：写 204 前先自增计数。
fn countingHandler(counter: *Counter) void {
    _ = counter.bump();
}

const TestController = struct {
    pub const routes = .{
        router.declaration.get("/health", noopHandler),
        router.declaration.get("/users/{id}", noopHandler),
        router.declaration.get("/count", countingHandler),
    };
};

const test_beans = [_]type{Counter};
const test_routes = collectRoutes(.{ .beans = &test_beans }, &.{TestController});

fn testProc(io: Io, environ_map: *std.process.Environ.Map, arena: *std.heap.ArenaAllocator) std.process.Init {
    return .{
        .gpa = testing.allocator,
        .arena = arena,
        .io = io,
        .environ_map = environ_map,
        .preopens = .empty,
        .minimal = .{
            .environ = std.process.Environ.empty,
            .args = testArgs(1),
        },
    };
}

fn testArgs(comptime n: usize) std.process.Args {
    if (@import("builtin").os.tag == .windows) {
        const V = struct {
            var buf: [n]u16 = @splat(0);
        };
        return .{ .vector = &V.buf };
    } else {
        const V = struct {
            var buf: [n][*:0]const u8 = @splat("");
        };
        return .{ .vector = &V.buf };
    }
}

const TestApp = App(.{ .beans = &test_beans }, test_routes);

test "construct with beans and route table" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try TestApp.init(testProc(threaded.io(), &environ_map, &arena), .{ .port = 0 });
    defer app.deinit();

    try testing.expect(app.table().hasPath("/health"));
    try testing.expect(app.table().hasPath("/users/1"));
    try testing.expectEqual(@as(u32, 0), app.container().get(Counter).calls);
}

test "end-to-end: request reaches handler with injected bean" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try TestApp.init(testProc(io, &environ_map, &arena), .{ .port = 0 });
    defer app.deinit();

    try app.start();
    try testing.expectError(error.AlreadyStarted, app.start());
    const port = app.port();
    try testing.expect(port != 0);

    // 打三个请求到 /count，每次 handler 都会 bump 注入的 Counter
    for (0..3) |_| {
        const resp = try roundTrip(io, port, "GET /count HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
        testing.allocator.free(resp);
    }

    app.stop();
    app.stop();
    try testing.expectError(error.AlreadyStopped, app.start());
    try expectListenerClosed(io, port);
    try testing.expectEqual(@as(u32, 3), app.container().get(Counter).calls);
}

fn roundTrip(io: Io, port: u16, request: []const u8) ![]u8 {
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    const cs = try addr.connect(io, .{ .mode = .stream });
    defer cs.close(io);

    try sendRequest(io, cs, request);
    return readResponse(io, cs);
}

fn sendRequest(io: Io, stream: Io.net.Stream, request: []const u8) !void {
    var buf: [1024]u8 = undefined;
    var writer = stream.writer(io, &buf);
    try writer.interface.writeAll(request);
    try writer.interface.flush();
}

fn readResponse(io: Io, stream: Io.net.Stream) ![]u8 {
    var buf: [4096]u8 = undefined;
    var reader = stream.reader(io, &buf);
    return reader.interface.allocRemaining(testing.allocator, .limited(64 * 1024));
}

fn expectListenerClosed(io: Io, port: u16) !void {
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    if (addr.connect(io, .{ .mode = .stream })) |stream| {
        stream.close(io);
        return error.ListenerStillOpen;
    } else |err| try testing.expectEqual(error.ConnectionRefused, err);
}

test "deinit releases listener before start and after accept startup failure" {
    var threaded: Io.Threaded = .init(testing.allocator, .{ .concurrent_limit = .nothing });
    defer threaded.deinit();
    const io = threaded.io();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    for ([_]bool{ false, true }) |try_start| {
        const port = blk: {
            var app = try TestApp.init(testProc(io, &environ_map, &arena), .{ .port = 0 });
            defer app.deinit();
            if (try_start) try testing.expectError(error.ConcurrencyUnavailable, app.start());
            break :blk app.port();
        };
        try expectListenerClosed(io, port);
    }
}

const DrainProbe = struct {
    io: Io,
    entered: Io.Event = .unset,
    stopping: Io.Event = .unset,
    release: Io.Event = .unset,
    exited: bool = false,
    canceled: bool = false,
    destroyed_after_cancel: bool = false,

    fn handler(bean: *DrainBean) []const u8 {
        const self = bean.probe;
        defer self.exited = true;
        self.entered.set(self.io);
        self.release.wait(self.io) catch {
            self.canceled = true;
            return "";
        };
        return "finished";
    }

    fn onLog(ptr: *anyopaque, line: []const u8) void {
        const self: *DrainProbe = @ptrCast(@alignCast(ptr));
        if (std.mem.find(u8, line, "\"event\":\"server.listen.stop\"") != null) self.stopping.set(self.io);
    }

    fn allowResponse(self: *DrainProbe) void {
        self.stopping.waitTimeout(self.io, test_timeout) catch return;
        self.release.set(self.io);
    }
};

const test_timeout: Io.Timeout = .{ .duration = .{ .clock = .awake, .raw = .fromSeconds(5) } };
const DrainBean = struct {
    probe: *DrainProbe,

    pub fn init(probe: *DrainProbe) DrainBean {
        return .{ .probe = probe };
    }

    pub fn deinit(self: *DrainBean) void {
        self.probe.destroyed_after_cancel = self.probe.exited and self.probe.canceled;
    }
};
const drain_spec: api.Spec = .{
    .beans = &.{DrainBean},
    .config = struct { probe: *DrainProbe },
};
const DrainApp = App(drain_spec, collectRoutes(drain_spec, &.{struct {
    pub const routes = .{router.declaration.get("/", DrainProbe.handler)};
}}));

test "app stop writes the complete in-flight response within the drain budget" {
    try verifyAppDrain(false);
}

test "app deinit cancels an expired drain and joins before destroying beans" {
    try verifyAppDrain(true);
}

fn verifyAppDrain(expire: bool) !void {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var probe: DrainProbe = .{ .io = io };
    var app = try DrainApp.initWith(testProc(io, &environ_map, &arena), .{
        .port = 0,
        .max_requests_per_connection = 1,
        .drain_timeout_ms = if (expire) 20 else 5000,
        .shutdown_poll_ms = 5,
    }, .{ .probe = &probe });
    var destroyed = false;
    defer if (!destroyed) app.deinit();
    app.withLogSink(.{ .ptr = &probe, .vtable = &.{ .write = DrainProbe.onLog } });
    try app.start();

    const port = app.port();
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    const stream = try addr.connect(io, .{ .mode = .stream });
    defer stream.close(io);
    try sendRequest(io, stream, "GET / HTTP/1.1\r\nhost: t\r\n\r\n");
    try probe.entered.waitTimeout(io, test_timeout);

    if (expire) {
        app.deinit();
        destroyed = true;
        try testing.expect(probe.destroyed_after_cancel);
    } else {
        const release = try std.Thread.spawn(.{}, DrainProbe.allowResponse, .{&probe});
        defer release.join();
        app.stop();
        const response = try readResponse(io, stream);
        defer testing.allocator.free(response);
        try testing.expect(std.mem.startsWith(u8, response, "HTTP/1.1 200 OK\r\n"));
        try testing.expect(std.mem.find(u8, response, "\r\nconnection: close\r\n") != null);
        try testing.expect(std.mem.endsWith(u8, response, "\r\n\r\nfinished"));
        try testing.expect(probe.exited and !probe.canceled);
    }
    try expectListenerClosed(io, port);
}

test "app stops on a shutdown request and logs its lifecycle" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try TestApp.init(testProc(threaded.io(), &environ_map, &arena), .{
        .port = 0,
        .drain_timeout_ms = 2000,
        .shutdown_poll_ms = 10,
    });
    defer app.deinit();

    var cap = log_mod.CapturingSink.init(testing.allocator);
    defer cap.deinit();
    app.withLogSink(cap.sink());

    app.requestShutdown();

    try app.run();
    try testing.expect(app.state.shutdown.requested());

    const text = cap.text();
    var lines = std.mem.splitScalar(u8, text, '\n');
    var start = try std.json.parseFromSlice(std.json.Value, testing.allocator, lines.next().?, .{});
    defer start.deinit();
    try testing.expectEqualStrings("server.listen.start", start.value.object.get("event").?.string);
    try testing.expectEqual(@as(i64, app.port()), start.value.object.get("port").?.integer);
    try testing.expect(app.port() != 0);
    try testing.expect(std.mem.indexOf(u8, text, "server.listen.stop") != null);
}

const CfgApp = App(.{ .config = TestConfig }, &.{});
const TestConfig = struct {
    server: struct {
        port: u16 = 8080,
        name: []const u8 = "default",
    } = .{},
    db: struct {
        db_password: []const u8 = "",
    } = .{},
};

fn writeCfg(io: Io, dir: std.Io.Dir, name: []const u8, data: []const u8) !void {
    try dir.writeFile(io, .{ .sub_path = name, .data = data });
}

fn cfgDirPath(io: Io, tmp: *testing.TmpDir, arena: std.mem.Allocator) ![]const u8 {
    return tmp.dir.realPathFileAlloc(io, ".", arena);
}

test "config precedence: file < profile < env < args" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try writeCfg(io, tmp.dir, "application.zon", ".{ .server = .{ .port = 1000, .name = \"base\" } }");
    try writeCfg(io, tmp.dir, "application-dev.zon", ".{ .server = .{ .port = 8080 } }");

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};

    // 只有基础文件
    {
        const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag);
        try testing.expectEqual(@as(u16, 1000), cfg.server.port);
        try testing.expectEqualStrings("base", cfg.server.name);
    }
    // profile 经环境变量选择
    try environ_map.put("APP_PROFILE", "dev");
    {
        const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag);
        try testing.expectEqual(@as(u16, 8080), cfg.server.port);
        try testing.expectEqualStrings("base", cfg.server.name);
    }
    // 环境变量覆盖 profile
    try environ_map.put("APP_SERVER_PORT", "3000");
    {
        const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag);
        try testing.expectEqual(@as(u16, 3000), cfg.server.port);
        try testing.expectEqualStrings("base", cfg.server.name);
    }
    // 命令行覆盖环境变量
    {
        const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{
            .dir = dir,
            .args = &.{ "prog", "--server.port=4000" },
        }, &diag);
        try testing.expectEqual(@as(u16, 4000), cfg.server.port);
    }
}

test "config uses the configured environment prefix" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try writeCfg(io, tmp.dir, "application-dev.zon", ".{ .server = .{ .name = \"dev\" } }");
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    try environ_map.put("TEST_SERVER_PORT", "4321");
    try environ_map.put("TEST_PROFILE", "dev");
    try environ_map.put("APP_SERVER_PORT", "1111");
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var diag: config_mod.Diag = .{};
    const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{
        .dir = try cfgDirPath(io, &tmp, arena.allocator()),
        .env_prefix = "test",
    }, &diag);
    try testing.expectEqual(@as(u16, 4321), cfg.server.port);
    try testing.expectEqualStrings("dev", cfg.server.name);
}

test "missing profile file falls back to base" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try writeCfg(io, tmp.dir, "application.zon", ".{ .server = .{ .port = 1000 } }");

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir, .profile = "prod" }, &diag);
    try testing.expectEqual(@as(u16, 1000), cfg.server.port);
}

test "secret in profile file is rejected without leaking value" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try writeCfg(io, tmp.dir, "application-dev.zon", ".{ .db = .{ .db_password = \"hunter2\" } }");

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    try testing.expectError(
        error.SecretInFile,
        CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir, .profile = "dev" }, &diag),
    );
    try testing.expectEqualStrings("db.db_password", diag.message);
    try testing.expect(std.mem.endsWith(u8, diag.path, "/application-dev.zon"));
    try testing.expect(std.mem.indexOf(u8, diag.message, "hunter2") == null);
}

test "secret via env is allowed" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    try environ_map.put("APP_DB_DB_PASSWORD", "hunter2");
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag);
    try testing.expectEqualStrings("hunter2", cfg.db.db_password);
}

test "unknown field in file reports line" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    const invalid = ".{\n  .server = .{\n    .prot = 1,\n  },\n}\n";

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    for ([_][]const u8{ "application.zon", "application-dev.zon" }, [_][]const u8{ "", "dev" }) |name, profile| {
        try writeCfg(io, tmp.dir, name, invalid);
        try testing.expectError(error.InvalidConfig, CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir, .profile = profile }, &diag));
        try testing.expect(std.mem.endsWith(u8, diag.path, name));
        try testing.expectEqual(@as(u32, 3), diag.line);
        try testing.expectEqual(@as(u32, 6), diag.column);
        try testing.expect(std.mem.startsWith(u8, diag.message, diag.path));
        try writeCfg(io, tmp.dir, name, ".{}");
    }
}
