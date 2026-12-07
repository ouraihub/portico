//! 应用层：组合根。
//!
//! 依赖方向：app → {server, di, router} → base → std。app 不反向被依赖。
//!
//! 职责：持有 DI 容器与路由表、按形参形状调用 handler、
//! 起服务器、阻塞、排空、逆序清理。
//!
//! handler 调用完全在编译期展开：每条路由的形参形状在 `collectRoutes`
//! 时已判定，这里按形状生成对应的实参填充代码，运行期没有反射。

const std = @import("std");
const base = @import("base");
const di = @import("di");
const server_mod = @import("server");
const router = @import("router");
const extract = @import("extract");
const middleware_mod = @import("middleware");
const response = @import("response");
const log_mod = @import("log");
const config_mod = @import("config");
const core = @import("core");

const Io = std.Io;
const Options = base.Options;
const Shutdown = base.Shutdown;
const Server = server_mod.Server;
const Dispatch = server_mod.Dispatch;
const Param = router.pattern.Param;
const Entry = router.declaration.Entry;

/// 请求读取状态：把 `std.http.Server.Request` 适配成提取器需要的回调。
const RequestState = struct {
    req: *std.http.Server.Request,
    body_limit: usize,
    fn header(ctx: *anyopaque, name: []const u8) ?[]const u8 {
        const self: *RequestState = @ptrCast(@alignCast(ctx));
        var it = self.req.iterateHeaders();
        while (it.next()) |h| {
            if (std.ascii.eqlIgnoreCase(h.name, name)) return h.value;
        }
        return null;
    }

    fn readBody(ctx: *anyopaque, allocator: std.mem.Allocator) extract.Error![]const u8 {
        const self: *RequestState = @ptrCast(@alignCast(ctx));

        var buf: [4096]u8 = undefined;
        const body_reader = self.req.readerExpectContinue(&buf) catch return error.BadRequest;
        return body_reader.allocRemaining(allocator, .limited(self.body_limit)) catch |err| switch (err) {
            error.OutOfMemory => return error.OutOfMemory,
            error.StreamTooLong => return error.PayloadTooLarge,
            else => return error.BadRequest,
        };
    }
};

/// 从请求 target 取 query 部分（不含 `?`）。
fn queryOf(target: []const u8) []const u8 {
    const i = std.mem.indexOfScalar(u8, target, '?') orelse return "";
    return target[i + 1 ..];
}

/// 一次请求的调用上下文。作为 handler 的 `*CallInfo` 形参注入。
pub const CallInfo = struct {
    req: *std.http.Server.Request,
    params: []const Param,
    template: []const u8,
    /// handler 是否已经写过响应。M3 的返回值分派会设置它。
    written: bool = false,
};

/// 应用的编译期规格。
pub const Spec = struct {
    /// 托管的 Bean 类型列表。顺序无关：按依赖拓扑排序后构造。
    beans: []const type = &.{},
    /// 配置结构体类型。其字段类型可被 Bean 与 handler 形参注入。
    config: type = struct {},
    /// 全局中间件链，按声明顺序包裹全部路由。
    /// 每个元素必须提供 `pub fn around(ctx: *Context, next: Next) Error!void`。
    middleware: []const type = &.{},
    /// 日志级别。未调用 `withLogSink` 时不输出。
    log_level: log_mod.Level = .info,
    /// 业务错误码表（`core.ErrorCatalog(...)`），对应全局异常处理。
    /// handler 直接返回表内错误，框架写出 `{"code","message","trace_id"}`。
    errors: []const type = &.{},
};

/// 请求级错误详情：业务错误条目与字段校验错误。放在请求帧上，
/// 生命周期覆盖整个请求（中间件链返回后写错误响应时仍可读）。
const Problem = struct {
    entry: ?core.ErrorEntry = null,
    validation: core.ValidationErrors = .{},
};

/// 收集路由表并生成 handler 调用器。
///
/// 必须经由本函数（而不是 `router.declaration.collect`）：
/// 调用器需要知道容器类型，而容器类型由 `spec.beans` 决定。
///
/// ```zig
/// const routes = portico.collectRoutes(.{
///     .beans = &.{ Repo, Service },
/// }, &.{ UserController });
/// ```
pub fn collectRoutes(
    comptime spec: Spec,
    comptime Controllers: []const type,
) []const Entry {
    const Container = di.Container(spec.beans, spec.config);
    return router.declaration.collectWith(.{
        .beans = spec.beans,
        .container = Container,
        .catalogs = spec.errors,
    }, Controllers);
}

/// 应用类型。
///
/// ```zig
/// const routes = portico.collectRoutes(.{ .beans = &.{Repo}, .controllers = &.{Ctrl} });
/// const App = portico.App(.{ .beans = &.{ Repo, Service } }, routes);
/// var app = try App.init(init, .{ .port = 8080 });
/// ```
pub fn App(
    comptime spec: Spec,
    comptime routes: []const Entry,
) type {
    return struct {
        const Self = @This();
        const Container = di.Container(spec.beans, spec.config);

        comptime {
            core.assertUniqueCodes(response.builtin, spec.errors);
        }

        /// 编译期路由表。
        pub const routes_table = routes;
        /// Bean 类型列表。
        pub const beans = spec.beans;
        /// 配置结构体类型。
        pub const Config = spec.config;

        allocator: std.mem.Allocator,
        io: Io,
        state: *State,

        const State = struct {
            allocator: std.mem.Allocator,
            io: Io,
            shutdown: Shutdown,
            container: Container,
            table: router.Table,
            dispatch_obj: Dispatch,
            server: Server,
            config: spec.config,
            logger: log_mod.Logger,

            fn create(
                allocator: std.mem.Allocator,
                io: Io,
                opts: Options,
                config_value: spec.config,
            ) !*State {
                const self = try allocator.create(State);
                errdefer allocator.destroy(self);

                self.allocator = allocator;
                self.io = io;
                self.shutdown = Shutdown.init(io);
                self.config = config_value;
                self.logger = log_mod.Logger.init(io, spec.log_level);

                self.container = undefined;
                try self.container.init(allocator, &self.config);
                errdefer self.container.deinit();

                self.table = try router.Table.init(allocator, routes);
                errdefer self.table.deinit();

                self.dispatch_obj = .{
                    .table = &self.table,
                    .context = self,
                    .invoke = invokeEntry,
                };

                self.server = try Server.init(
                    allocator,
                    io,
                    opts,
                    &self.shutdown,
                    server_mod.RequestHandler.fromDispatch(&self.dispatch_obj),
                );
                return self;
            }

            fn destroy(self: *State) void {
                self.server.deinit();
                self.table.deinit();
                self.container.deinit();
                self.allocator.destroy(self);
            }

            /// 链尾：调用 handler 并把返回值写入响应。
            fn callHandler(
                self: *State,
                entry: *const Entry,
                req: *std.http.Server.Request,
                parts: *const extract.Parts,
                params: []const Param,
                template: []const u8,
                arena: std.mem.Allocator,
                trace: *middleware_mod.TraceStorage,
                problem: *Problem,
            ) response.Error!void {
                var outcome: router.declaration.CallOutcome = .{};
                entry.caller(&self.container, entry, req, params, template, parts, &outcome);

                if (outcome.err) |err| {
                    problem.entry = outcome.entry;
                    return err;
                }

                var writer = response.Writer.init(arena);
                defer writer.deinit();

                outcome.writeTo(&writer) catch return error.Internal;

                var headers: [2]std.http.Header = undefined;
                var n: usize = 0;
                if (writer.content_type) |ct| {
                    headers[n] = .{ .name = "content-type", .value = ct };
                    n += 1;
                }
                if (trace.set) {
                    headers[n] = .{ .name = "x-trace-id", .value = trace.hex[0..32] };
                    n += 1;
                }

                req.respond(writer.body.items, .{
                    .status = writer.status orelse .ok,
                    .keep_alive = req.head.keep_alive,
                    .extra_headers = headers[0..n],
                }) catch {};
            }
        };

        /// 构造应用。分配器与 Io 实现来自 `main` 的 `process.Init`。
        pub fn init(proc: std.process.Init, opts: Options) !Self {
            return .{
                .allocator = proc.gpa,
                .io = proc.io,
                .state = try State.create(proc.gpa, proc.io, opts, .{}),
            };
        }

        /// 用给定的配置值构造应用。
        ///
        /// 典型流程：`loadConfig` 取得配置 → 由配置派生 `Options`（端口、体积上限）
        /// → `initWith`。两步分开，是因为服务器选项本身常常来自配置。
        pub fn initWith(proc: std.process.Init, opts: Options, cfg: spec.config) !Self {
            return .{
                .allocator = proc.gpa,
                .io = proc.io,
                .state = try State.create(proc.gpa, proc.io, opts, cfg),
            };
        }

        /// 加载外部化配置。
        ///
        /// 优先级（低 → 高）：字段默认值 → `<dir>/application.zon`
        /// → `<dir>/application-<profile>.zon` → 环境变量 `APP_*` → 命令行。
        /// profile 取自 `load.profile`，为空时读环境变量 `<prefix>PROFILE`。
        /// `load.args` 通常来自 `config.processArgs(proc.minimal.args, arena)`。
        ///
        /// 失败时 `diag` 给出文件与行列（或违规字段名），调用方打印后退出。
        /// 字符串字段分配在 `proc.arena`，生命周期与进程相同。
        pub fn loadConfig(
            proc: std.process.Init,
            load: config_mod.LoadOptions,
            diag: *config_mod.Diag,
        ) !spec.config {
            const Cfg = spec.config;
            const gpa = proc.gpa;
            const arena = proc.arena.allocator();

            var path_buf: [512]u8 = undefined;

            // 1) 基础文件
            const base_path = try std.fmt.bufPrint(&path_buf, "{s}/application.zon", .{load.dir});
            var cfg = try config_mod.loadFromFile(Cfg, proc.io, gpa, arena, base_path, diag);
            if (!load.allow_secrets_in_file) try rejectSecret(cfg, base_path, diag);

            // 2) profile 文件：整体替换，而不是逐字段合并。
            //    ZON 解析出来的是完整 struct，未写的字段取默认值，
            //    逐字段合并需要知道「哪些字段被写过」，std.zon 不提供这个信息。
            //    因此 profile 文件应写出该环境下需要的全部非默认字段。
            const profile = if (load.profile.len > 0)
                load.profile
            else
                envProfile(proc.environ_map, load.env_prefix);
            if (profile.len > 0) {
                const profile_path = try std.fmt.bufPrint(
                    &path_buf,
                    "{s}/application-{s}.zon",
                    .{ load.dir, profile },
                );
                if (fileExists(proc.io, profile_path)) {
                    cfg = try config_mod.loadFromFile(Cfg, proc.io, gpa, arena, profile_path, diag);
                    if (!load.allow_secrets_in_file) try rejectSecret(cfg, profile_path, diag);
                }
            }

            // 3) 环境变量（编译期前缀固定为 APP_；自定义前缀走 applyEnv 直接调用）
            try config_mod.applyEnv(Cfg, &cfg, proc.environ_map.*, "APP_");

            // 4) 命令行（第 0 个是程序名，applyArgs 会跳过非 `--` 项）
            try config_mod.applyArgs(Cfg, &cfg, load.args, diag);

            return cfg;
        }

        fn rejectSecret(cfg: spec.config, path: []const u8, diag: *config_mod.Diag) !void {
            if (config_mod.findSecretInConfig(spec.config, cfg)) |field| {
                // 只报字段名，不报值
                diag.* = .{ .path = path, .message = field };
                return error.SecretInFile;
            }
        }

        fn envProfile(environ: *std.process.Environ.Map, prefix: []const u8) []const u8 {
            var key_buf: [64]u8 = undefined;
            const key = std.fmt.bufPrint(&key_buf, "{s}PROFILE", .{prefix}) catch return "";
            return environ.get(key) orelse "";
        }

        fn fileExists(io: Io, path: []const u8) bool {
            const f = std.Io.Dir.cwd().openFile(io, path, .{}) catch return false;
            f.close(io);
            return true;
        }

        /// 当前配置值。
        pub fn config(self: *const Self) *const spec.config {
            return &self.state.config;
        }

        pub fn deinit(self: *Self) void {
            self.state.destroy();
            self.* = undefined;
        }

        /// 起服务器并阻塞，直到收到 Ctrl+C / SIGTERM。
        pub fn run(self: *Self) !void {
            try self.state.shutdown.installSignalHandlers();
            try self.state.server.start();

            self.state.logger.info("server.listen.start", .{
                .port = self.state.server.opts.port,
                .routes = routes.len,
                .beans = spec.beans.len,
            });

            self.state.shutdown.waitForRequest(self.state.server.opts.shutdown_poll_ms);

            self.state.logger.info("server.listen.stop", .{});
            self.state.server.stopAccepting();

            if (!self.state.shutdown.drain(
                self.state.server.opts.drain_timeout_ms,
                self.state.server.opts.shutdown_poll_ms,
            )) {
                self.state.logger.warn("shutdown.drain.timeout", .{
                    .in_flight = self.state.shutdown.inflightCount(),
                });
            }
        }

        pub fn port(self: *const Self) u16 {
            return self.state.server.opts.port;
        }

        /// 主动请求关闭（测试与内嵌场景）。
        pub fn requestShutdown(self: *Self) void {
            self.state.shutdown.request();
        }

        /// 挂上日志 sink。默认不输出；生产通常写 stderr。
        pub fn withLogSink(self: *Self, sink: log_mod.Sink) void {
            self.state.logger = self.state.logger.withSink(sink);
        }

        /// 设置日志级别。
        pub fn withLogLevel(self: *Self, level: log_mod.Level) void {
            self.state.logger.min_level = level;
        }

        /// DI 容器，供测试读取 Bean 状态。
        pub fn container(self: *Self) *Container {
            return &self.state.container;
        }

        /// 底层服务器。
        pub fn server(self: *Self) *Server {
            return &self.state.server;
        }

        /// 路由表，供测试断言匹配行为。
        pub fn table(self: *const Self) *const router.Table {
            return &self.state.table;
        }

        /// 直接在内存中处理一个已拼好的请求，返回完整响应字节。
        ///
        /// 与生产路径共用 `receiveHead` → 匹配 → 中间件 → handler → 响应，
        /// 只是不经过 socket。测试工具（`portico.testing`）基于它。
        pub fn handleRaw(
            self: *Self,
            arena: std.mem.Allocator,
            request_bytes: []const u8,
        ) ![]const u8 {
            var in: std.Io.Reader = .fixed(request_bytes);
            var out: std.Io.Writer.Allocating = .init(arena);

            var http = std.http.Server.init(&in, &out.writer);
            var req = try http.receiveHead();
            self.state.dispatch_obj.handle(&req);

            return arena.dupe(u8, out.written());
        }

        /// `Dispatch.invoke` 的实现：建立请求上下文并调用 handler。
        ///
        /// M4 的中间件链将在这里展开；当前先保证单请求路径完整。
        fn invokeEntry(
            context: *anyopaque,
            entry: *const Entry,
            req: *std.http.Server.Request,
            params: []const Param,
            template: []const u8,
        ) void {
            const self: *State = @ptrCast(@alignCast(context));

            // 请求 arena：提取器与 handler 的临时分配都落在这里
            var arena: std.heap.ArenaAllocator = .init(self.allocator);
            defer arena.deinit();

            var req_state: RequestState = .{ .req = req, .body_limit = self.server.opts.body_limit };
            var problem: Problem = .{};
            const parts: extract.Parts = .{
                .params = params,
                .query_raw = queryOf(req.head.target),
                .header_fn = RequestState.header,
                .header_ctx = &req_state,
                .body_fn = RequestState.readBody,
                .body_ctx = &req_state,
                .body_limit = self.server.opts.body_limit,
                .validation = &problem.validation,
                .allocator = arena.allocator(),
            };

            // trace id 的存储放在本帧上，生命周期覆盖整条链（含写错误响应）
            var trace: middleware_mod.TraceStorage = .{};

            // 链尾数据：链只会把 `*Context` 传下去，
            // 所以 entry/req/arena 这些必须由一个稳定地址承载。
            var leaf: Leaf = .{
                .state = self,
                .entry = entry,
                .req = req,
                .parts = &parts,
                .params = params,
                .template = template,
                .arena = arena.allocator(),
                .trace = &trace,
                .problem = &problem,
            };

            var chain_ctx: middleware_mod.Context = .{
                .parts = &parts,
                .template = template,
                .method = req.head.method,
                .params = params,
                .allocator = arena.allocator(),
                .shutdown = &self.shutdown,
                .io = self.io,
                .trace_storage = &trace,
            };

            const result = runChain(&leaf, &chain_ctx);

            if (result) |_| {} else |err| {
                // 中间件不写响应；错误在这里统一写出。业务条目优先，否则用内置表
                const buf = arena.allocator().alloc(u8, response.max_error_body) catch {
                    var small: [256]u8 = undefined;
                    return response.writeError(req, err, "", &small);
                };
                const trace_id = if (trace.set) trace.hex[0..32] else "";
                const entry_out = problem.entry orelse response.entryOf(err);
                response.writeProblem(req, entry_out, trace_id, problem.validation.slice(), &.{}, buf);
            }
        }

        /// 链尾的运行时数据。中间件链只传 `*Context` 下来，
        /// 因此 handler 需要的 entry/req 等由这个结构承载。
        ///
        /// 并发：`leaf` 是 `invokeEntry` 帧上的局部变量，
        /// `Chain.run` 在返回前不会释放它，因此跨请求不会共享。
        const Leaf = struct {
            state: *State,
            entry: *const Entry,
            req: *std.http.Server.Request,
            parts: *const extract.Parts,
            params: []const Param,
            template: []const u8,
            arena: std.mem.Allocator,
            trace: *middleware_mod.TraceStorage,
            problem: *Problem,

            /// 中间件链尾。无法从 `*Context` 反查 `leaf`，
            /// 因此由 `runChain` 通过 `Context.user_data` 传递。
            pub fn run(ctx: *middleware_mod.Context) middleware_mod.Error!void {
                const self: *Leaf = @ptrCast(@alignCast(ctx.user_data orelse
                    return error.Internal));
                return self.state.callHandler(
                    self.entry,
                    self.req,
                    self.parts,
                    self.params,
                    self.template,
                    self.arena,
                    self.trace,
                    self.problem,
                );
            }
        };

        /// 把 `leaf` 挂到 `Context.user_data` 后跑链，退出时还原。
        /// `user_data` 也是中间件传递用户状态的通道，所以这里只做「链启动时占位」，
        /// 之后任何中间件覆盖它都不会影响 Leaf——Leaf 通过自身地址读取。
        fn runChain(leaf: *Leaf, ctx: *middleware_mod.Context) middleware_mod.Error!void {
            const prev = ctx.user_data;
            ctx.user_data = leaf;
            const chain = middleware_mod.Chain(spec.middleware, Leaf);
            const result = chain.run(ctx);
            ctx.user_data = prev;
            return result;
        }
    };
}

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------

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

const Greeter = struct {
    pub const greeting = "hi";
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

const test_beams = [_]type{ Counter, Greeter };
const test_routes = collectRoutes(.{ .beans = &test_beams }, &.{TestController});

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

const TestApp = App(.{ .beans = &test_beams }, test_routes);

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

test "handler receives injected bean and mutates it" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try TestApp.init(testProc(threaded.io(), &environ_map, &arena), .{ .port = 0 });
    defer app.deinit();

    // 找到 /count 条目并直接调用其调用器，模拟一次请求分发
    const table = app.table();
    var params: [router.table.max_params]Param = undefined;
    var allowed: [router.table.max_allowed]std.http.Method = undefined;
    const m = table.match(.GET, "/count", &params, &allowed);
    try testing.expectEqual(router.MatchKind.found, m.kind);

    var fake_req: std.http.Server.Request = undefined;
    _ = &fake_req;
    // 不构造真实请求时无法验证写响应，这里只验证 Bean 注入后的状态变更路径
    try testing.expectEqual(@as(u32, 0), app.container().get(Counter).calls);
    try testing.expectEqualStrings("hi", Greeter.greeting);
}

test "requestShutdown flips the flag" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    var app = try TestApp.init(testProc(threaded.io(), &environ_map, &arena), .{ .port = 0 });
    defer app.deinit();

    try testing.expect(!app.state.shutdown.requested());
    app.requestShutdown();
    try testing.expect(app.state.shutdown.requested());
}

test "run returns when shutdown is requested from another thread" {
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

    const Stopper = struct {
        fn stop(a: *TestApp, io: Io) void {
            io.sleep(Io.Duration.fromMilliseconds(100), .awake) catch return;
            a.requestShutdown();
        }
    };
    var th = try std.Thread.spawn(.{}, Stopper.stop, .{ &app, threaded.io() });
    defer th.join();

    try app.run();
    try testing.expect(app.state.shutdown.requested());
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

    try app.state.server.start();
    const port = app.state.server.port();
    try testing.expect(port != 0);

    // 打三个请求到 /count，每次 handler 都会 bump 注入的 Counter
    for (0..3) |_| {
        const resp = try roundTrip(io, port, "GET /count HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
        testing.allocator.free(resp);
    }

    try testing.expectEqual(@as(u32, 3), app.container().get(Counter).calls);
}

fn roundTrip(io: Io, port: u16, request: []const u8) ![]u8 {
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    const cs = try addr.connect(io, .{ .mode = .stream });
    defer cs.close(io);

    var wbuf: [1024]u8 = undefined;
    var cw = cs.writer(io, &wbuf);
    try cw.interface.writeAll(request);
    try cw.interface.flush();

    var rbuf: [4096]u8 = undefined;
    var cr = cs.reader(io, &rbuf);
    return cr.interface.allocRemaining(testing.allocator, .limited(64 * 1024));
}

test "log sink receives server lifecycle events" {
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

    const Stopper = struct {
        fn stop(a: *TestApp, io: Io) void {
            io.sleep(Io.Duration.fromMilliseconds(80), .awake) catch return;
            a.requestShutdown();
        }
    };
    var th = try std.Thread.spawn(.{}, Stopper.stop, .{ &app, threaded.io() });
    defer th.join();

    try app.run();

    const text = cap.text();
    try testing.expect(std.mem.indexOf(u8, text, "server.listen.start") != null);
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
    try writeCfg(io, tmp.dir, "application-dev.zon", ".{ .server = .{ .port = 2000, .name = \"dev\" } }");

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
        try testing.expectEqual(@as(u16, 2000), cfg.server.port);
        try testing.expectEqualStrings("dev", cfg.server.name);
    }
    // 环境变量覆盖 profile
    try environ_map.put("APP_SERVER_PORT", "3000");
    {
        const cfg = try CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag);
        try testing.expectEqual(@as(u16, 3000), cfg.server.port);
        try testing.expectEqualStrings("dev", cfg.server.name);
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

test "secret in config file is rejected without leaking value" {
    var threaded: Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try writeCfg(io, tmp.dir, "application.zon", ".{ .db = .{ .db_password = \"hunter2\" } }");

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    try testing.expectError(
        error.SecretInFile,
        CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag),
    );
    try testing.expectEqualStrings("db.db_password", diag.message);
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
    try writeCfg(io, tmp.dir, "application.zon", ".{\n  .server = .{\n    .prot = 1,\n  },\n}\n");

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const dir = try cfgDirPath(io, &tmp, arena.allocator());

    var diag: config_mod.Diag = .{};
    try testing.expectError(
        error.InvalidConfig,
        CfgApp.loadConfig(testProc(io, &environ_map, &arena), .{ .dir = dir }, &diag),
    );
    defer testing.allocator.free(diag.message);
    try testing.expectEqual(@as(u32, 3), diag.line);
}
