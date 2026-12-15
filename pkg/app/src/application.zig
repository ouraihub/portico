//! 应用装配与生命周期。
const std = @import("std");
const base = @import("base");
const di = @import("di");
const server_mod = @import("server");
const router = @import("router");
const response = @import("response");
const log_mod = @import("log");
const config_mod = @import("config");
const core = @import("core");
const Spec = @import("spec.zig").Spec;
const configuration = @import("configuration.zig");
const request_pipeline = @import("request_pipeline.zig");

const Io = std.Io;
const Options = base.Options;
const Shutdown = base.Shutdown;
const Server = server_mod.Server;
const Dispatch = server_mod.Dispatch;
const Entry = router.declaration.Entry;

pub fn App(
    comptime spec: Spec,
    comptime routes: []const Entry,
) type {
    return struct {
        const Self = @This();
        const Container = di.Container(spec.beans, spec.config);
        const Lifecycle = enum { created, running, stopping, stopped };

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
            lifecycle: Lifecycle,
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
                logger: log_mod.Logger,
            ) !*State {
                const self = try allocator.create(State);
                errdefer allocator.destroy(self);

                self.allocator = allocator;
                self.io = io;
                self.shutdown = Shutdown.init(io);
                self.lifecycle = .created;
                self.config = config_value;
                self.logger = logger;

                self.container = undefined;
                try self.container.init(allocator, io, self.logger, &self.config);
                errdefer self.container.deinit();

                self.table = try router.Table.init(allocator, routes);
                errdefer self.table.deinit();

                self.dispatch_obj = .{
                    .table = &self.table,
                    .context = self,
                    .invoke = request_pipeline.Pipeline(State, spec.middleware, spec.request_logging, spec.quiet_request_routes).invokeEntry,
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
        };

        /// 构造应用。分配器与 Io 实现来自 `main` 的 `process.Init`。
        pub fn init(proc: std.process.Init, opts: Options) !Self {
            return initWith(proc, opts, .{});
        }

        /// 用给定的配置值构造应用。
        ///
        /// 典型流程：`loadConfig` 取得配置 → 由配置派生 `Options`（端口、体积上限）
        /// → `initWith`。两步分开，是因为服务器选项本身常常来自配置。
        pub fn initWith(proc: std.process.Init, opts: Options, cfg: spec.config) !Self {
            return initWithLogger(proc, opts, cfg, log_mod.Logger.init(proc.io, spec.log_level));
        }

        /// 在构造 Bean 前装配日志器。sink 与共享级别控制由调用方持有，须活到应用销毁之后。
        pub fn initWithLogger(proc: std.process.Init, opts: Options, cfg: spec.config, logger: log_mod.Logger) !Self {
            return .{
                .allocator = proc.gpa,
                .io = proc.io,
                .state = try State.create(proc.gpa, proc.io, opts, cfg, logger),
            };
        }

        /// 加载外部化配置。
        ///
        /// 优先级（低 → 高）：字段默认值 → `<dir>/application.zon`
        /// → profile 逐字段覆盖 → 环境变量 → 命令行。
        /// profile 取自 `load.profile`，为空时按 `load.env_prefix` 查找 `PROFILE`。
        /// `load.args` 通常来自 `config.processArgs(proc.minimal.args, arena)`。
        ///
        /// 失败时 `diag` 给出文件与行列（或违规字段名），调用方打印后退出。
        /// 文件配置与文件诊断由 `proc.arena` 持有。命令行诊断借用 `load.args`。
        pub fn loadConfig(
            proc: std.process.Init,
            load: config_mod.LoadOptions,
            diag: *config_mod.Diag,
        ) !spec.config {
            return configuration.loadConfig(spec.config, proc, load, diag);
        }

        /// 当前配置值。
        pub fn config(self: *const Self) *const spec.config {
            return &self.state.config;
        }

        pub fn deinit(self: *Self) void {
            self.stop();
            self.state.destroy();
            self.* = undefined;
        }

        /// 启动前设置或移除请求守卫。回调上下文由调用方持有，须在请求处理期间保持有效。
        pub fn setRequestGuard(self: *Self, guard: ?server_mod.dispatch.RequestGuard) !void {
            switch (self.state.lifecycle) {
                .created => self.state.dispatch_obj.guard = guard,
                .running => return error.AlreadyStarted,
                .stopping, .stopped => return error.AlreadyStopped,
            }
        }

        /// 启动后台监听。由组合根串行调用 start、stop、run 和 deinit。
        /// 失败后仍可调用 stop 或 deinit；已停止的实例不能重启。
        pub fn start(self: *Self) !void {
            switch (self.state.lifecycle) {
                .created => {},
                .running => return error.AlreadyStarted,
                .stopping, .stopped => return error.AlreadyStopped,
            }
            try self.state.server.start();
            self.state.lifecycle = .running;

            self.state.logger.info("server.listen.start", .{
                .port = self.port(),
                .routes = routes.len,
                .beans = spec.beans.len,
            });
        }

        /// 停止监听，排空并等待剩余任务退出；可重复调用。
        /// 排空预算耗尽后发出协作取消，不强杀 handler。
        pub fn stop(self: *Self) void {
            const was_running = switch (self.state.lifecycle) {
                .created => false,
                .running => true,
                .stopping, .stopped => return,
            };
            self.state.lifecycle = .stopping;
            self.state.shutdown.request();

            if (was_running) self.state.logger.info("server.listen.stop", .{});
            self.state.server.stopAccepting();

            if (!self.state.shutdown.drain(
                self.state.server.opts.drain_timeout_ms,
                self.state.server.opts.shutdown_poll_ms,
            )) {
                self.state.logger.warn("shutdown.drain.timeout", .{
                    .in_flight = self.state.shutdown.inflightCount(),
                });
            }
            // 即使计数已归零，也要等待连接任务完全退出。
            self.state.server.cancelConnections();
            self.state.lifecycle = .stopped;
        }

        /// 启动并阻塞，直到收到 Ctrl+C / SIGTERM 或 requestShutdown。
        pub fn run(self: *Self) !void {
            try self.state.shutdown.installSignalHandlers();
            defer self.state.shutdown.uninstallSignalHandlers();
            try self.start();
            defer self.stop();
            self.state.shutdown.waitForRequest(self.state.server.opts.shutdown_poll_ms);
        }

        pub fn port(self: *const Self) u16 {
            return self.state.server.port();
        }

        /// 可从其他线程请求关闭；只置位，不阻塞或释放资源。
        pub fn requestShutdown(self: *Self) void {
            self.state.shutdown.request();
        }

        /// 启动前替换 App 的 sink。已注入 Bean 的 Logger 副本保留自己的 sink。
        pub fn withLogSink(self: *Self, sink: log_mod.Sink) void {
            self.state.logger = self.state.logger.withSink(sink);
        }

        /// 启动前设置 App 的默认级别。已绑定的共享级别优先，已注入的副本不更新。
        pub fn withLogLevel(self: *Self, level: log_mod.Level) void {
            self.state.logger.min_level = level;
        }

        /// 启动前为 App 绑定共享级别。Bean 需通过 initWithLogger 获取同一控制器。
        pub fn withLogLevelControl(self: *Self, control: *const log_mod.LevelControl) void {
            self.state.logger = self.state.logger.withLevelControl(control);
        }

        /// DI 容器，供测试读取 Bean 状态。
        pub fn container(self: *Self) *Container {
            return &self.state.container;
        }

        /// 底层服务器；应用启停应通过 App 的生命周期接口。
        pub fn server(self: *Self) *Server {
            return &self.state.server;
        }

        /// 路由表，供测试断言匹配行为。
        pub fn table(self: *const Self) *const router.Table {
            return &self.state.table;
        }

        /// 直接在内存中处理一个已拼好的请求，返回完整响应字节。
        ///
        /// 与生产路径共用 `receiveHead` → 守卫 → 匹配 → 中间件 → handler → 响应，
        /// 只是不经过 socket。测试工具（`portico.testing`）基于它。
        /// 临时数据和响应都使用调用方提供的请求 arena；读完响应后方可重置它。
        pub fn handleRaw(
            self: *Self,
            arena: std.mem.Allocator,
            request_bytes: []const u8,
        ) ![]const u8 {
            var in: std.Io.Reader = .fixed(request_bytes);
            var out: std.Io.Writer.Allocating = .init(arena);
            defer out.deinit();

            var http = std.http.Server.init(&in, &out.writer);
            var req = try http.receiveHead();
            self.state.dispatch_obj.handle(&req, arena);

            return out.toOwnedSlice();
        }
    };
}
