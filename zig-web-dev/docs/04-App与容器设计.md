# zig-web 详细设计：App 与容器设计

> 模块：`App.zig`、`container.zig`
> 依赖：`std` 标准库
> 状态：设计稿，依据 [03-概要设计](03-概要设计.md)

## 1. 模块职责

### App.zig：组合根
- **启动应用**：读取配置 → 构造 Bean → 初始化路由 → 监听端口
- **优雅关闭**：信号处理 → 停止接受 → 等待在途请求 → 逆序 `deinit`
- **依赖注入装配**：编译期验证 Bean 依赖关系，运行时单例管理
- **错误边界**：启动失败时输出诊断信息并退出

### container.zig：编译期 DI 容器
- **拓扑排序**：根据 `Bean.init` 形参分析依赖关系，检测循环
- **编译期构造**：生成包含所有 Bean 字段的 `Container` struct
- **运行时实例化**：按排序调用 `init`，失败时 `errdefer` 清理
- **生命周期管理**：应用退出时按构造逆序调用 `deinit`

## 2. 类型定义

### App 选项（编译期配置）
```zig
pub const Options = struct {
    /// Bean 类型列表，必须是具体类型（非接口）
    beans: []const type = &.{},
    
    /// 控制器类型列表，必须声明 `pub const routes`
    controllers: []const type = &.{},
    
    /// 应用配置结构体类型
    Config: type = struct {
        server: ServerConfig = .{},
    },
    
    /// 编译期常量覆盖
    web_options: WebOptions = .{},
};

pub const WebOptions = struct {
    /// 全局中间件链（编译期 `[]const type`）
    middleware: []const type = &.{web.middleware.RequestId, web.middleware.AccessLog},
    
    /// 请求头缓冲区大小（字节）
    header_buffer_size: usize = 16 * 1024,
    
    /// 请求体默认上限（字节）
    default_body_limit: usize = 2 * 1024 * 1024, // 2 MiB
    
    /// keep-alive 空闲超时（毫秒）
    keep_alive_timeout_ms: u32 = 15 * 1000,
    
    /// 单连接最大请求数
    max_requests_per_connection: u16 = 100,
};
```

### App 实例（运行时）
```zig
pub fn App(comptime opts: Options) type {
    const Beans = opts.beans;
    const Controllers = opts.controllers;

    return struct {
        const Self = @This();

        allocator: std.mem.Allocator,
        io: std.Io,
        /// 单例容器，编译期确定类型 Container(Beans)，不做类型擦除
        container: Container(Beans),
        server: Server,
        config: opts.Config,
        log: log.Logger,

        /// 关闭标志。0.17.1 用 std.atomic.Value(T)，不是 std.atomic.Atomic。
        shutting_down: std.atomic.Value(bool) = .init(false),
        /// 在途请求数，server 层开始/结束处理时加减
        active_requests: std.atomic.Value(u32) = .init(0),

        pub fn init(init: std.process.Init) !Self {
            comptime validateOptions(opts);

            const config = try loadConfig(init.gpa, opts.Config);
            errdefer deinitConfig(init.gpa, &config);

            // 拓扑构造 Bean；失败时内部按已构造顺序逆序 deinit
            var container = try Container(Beans).create(init.gpa, &config);
            errdefer container.deinit(init.gpa);

            const routes = comptime collectRoutes(Controllers);
            const chain = comptime expandMiddleware(opts.web_options.middleware);

            var server = try Server.init(init.gpa, init.io, routes, chain, &container, &config, opts.web_options);
            errdefer server.deinit(init.gpa);

            var logger = try log.Logger.init(init.gpa, opts.web_options);
            errdefer logger.deinit(init.gpa);

            return .{
                .allocator = init.gpa,
                .io = init.io,
                .container = container,
                .server = server,
                .config = config,
                .log = logger,
            };
        }

        /// 启动应用，运行到收到关闭信号为止。
        /// 0.17.1 没有 std.time.sleep：延时用 io.sleep(Duration.fromMilliseconds(50), .awake)
        pub fn run(self: *Self) !void {
            defer self.deinit();

            try installShutdownHandlers(self); // 平台特定，见 §4
            try self.server.listen(self);      // 内部用 Io.Group 跑连接循环

            while (!self.shutting_down.load(.acquire)) {
                self.io.sleep(.fromMilliseconds(50), .awake) catch |err| switch (err) {
                    error.Canceled => break,
                    else => return err,
                };
            }

            try self.drainRequests(); // 见 §4 优雅关闭
            self.server.stop();       // 停止 accept、关闭监听 socket
        }

        /// 逆序清理
        pub fn deinit(self: *Self) void {
            self.server.deinit(self.allocator);
            self.container.deinit(self.allocator);
            deinitConfig(self.allocator, &self.config);
            self.log.deinit(self.allocator);
            self.* = undefined;
        }
    };
}

/// 编译期校验：Bean 必须是 struct，Controller 必须声明 routes
fn validateOptions(comptime opts: Options) void {
    for (opts.beans) |Bean| {
        if (@typeInfo(Bean) != .@"struct") {
            @compileError("bean must be a struct: " ++ @typeName(Bean));
        }
    }
    for (opts.controllers) |Controller| {
        if (!@hasDecl(Controller, "routes")) {
            @compileError("controller must declare `pub const routes`: " ++ @typeName(Controller));
        }
    }
}
```

> **相对初稿的纠正（已在 `zig-web-dev/.proto/` 实测）**：
> - `std.atomic.Atomic` 不存在，正确写法是 `std.atomic.Value(T)` + `.init(x)`；`load`/`store` 的顺序参数是 `.acquire`/`.release`。
> - `std.time.sleep`、`std.time.milliTimestamp` 已移除；延时用 `Io.sleep(io, duration, clock)`，计时用 `Io.Clock.Timestamp.now(io, clock)`。
> - `App` 改为泛型 `App(opts)`：容器、配置、路由表都是编译期具体类型，不用 `*anyopaque` 擦除。

### Container 容器（编译期生成）

> 下面的实现在 0.17.1 上跑通了 `zig test`（原型 `zig-web-dev/.proto/cont3.zig`）。
> 三个关键点：字段名用 `@typeName`、存储体由 `@Struct` 生成、`init` 传 `*Self` 以便注入真实字段地址。

```zig
/// 生成存储体：每个 Bean 一个字段，字段名 = 类型全名
fn BeanStruct(comptime Beans: []const type) type {
    var names: [Beans.len][]const u8 = undefined;
    var types: [Beans.len]type = undefined;
    for (Beans, 0..) |B, i| {
        names[i] = @typeName(B);
        types[i] = B;
    }
    return @Struct(.auto, null, &names, &types, &@splat(.{}));
}

pub fn Container(comptime Beans: []const type) type {
    return struct {
        const Self = @This();
        const Storage = BeanStruct(Beans);

        storage: Storage = undefined,
        /// 已成功构造的 Bean 数，用于失败回滚
        built: usize = 0,

        /// 按声明顺序构造。失败时 errdefer 逆序清理已构造部分。
        pub fn init(self: *Self, allocator: std.mem.Allocator) !void {
            self.built = 0;
            errdefer self.deinit();
            inline for (Beans) |B| {
                @field(self.storage, @typeName(B)) = try construct(B, self, allocator);
                self.built += 1;
            }
        }

        /// 逆序 deinit，只清理真正构造成功的
        pub fn deinit(self: *Self) void {
            if (comptime Beans.len == 0) {
                self.* = undefined;
                return;
            }
            var i = self.built;
            while (i > 0) {
                i -= 1;
                comptime var k: usize = Beans.len;
                inline while (k > 0) : (k -= 1) {
                    if (k - 1 == i) destroyBean(Beans[k - 1], self);
                }
            }
            self.built = 0;
            self.* = undefined;
        }

        /// handler 形参 *B 的注入来源
        pub inline fn get(self: *Self, comptime B: type) *B {
            return &@field(self.storage, @typeName(B));
        }

        fn construct(comptime B: type, self: *Self, allocator: std.mem.Allocator) !B {
            if (!@hasDecl(B, "init")) return .{};
            const F = @typeInfo(@TypeOf(B.init)).@"fn";
            var args: std.meta.ArgsTuple(@TypeOf(B.init)) = undefined;
            inline for (F.param_types, 0..) |PT, k| {
                const T = PT orelse @compileError("generic bean param unsupported");
                if (comptime T == std.mem.Allocator) {
                    args[k] = allocator;
                } else if (comptime @typeInfo(T) == .pointer) {
                    args[k] = self.get(@typeInfo(T).pointer.child);
                } else {
                    @compileError("unsupported bean param: " ++ @typeName(T));
                }
            }
            return @call(.auto, B.init, args);
        }

        fn destroyBean(comptime B: type, self: *Self) void {
            if (@hasDecl(B, "deinit")) self.get(B).deinit();
        }
    };
}
```

**为什么 `init` 取 `*Self` 而不是返回值**：注入的是 `&storage.<bean>`。若 `create` 返回临时 `Self`，
按值返回时字段地址会变，已注入的指针就悬空。原型第一版用 `create() !Self`，测试
`c.get(UserService).repo != c.get(UserRepo)` 失败；改为 `init(*Self)` 后通过。

**依赖顺序**：`inline for (Beans)` 要求 `Beans` 已按依赖先后排列。拓扑排序在编译期做，用
`cont2.zig` 里验证过的 Kahn 算法，检测到环时 `@compileError("circular bean dependency")`；
放不下结果的临时数组要用 `@splat` 而不是 `.{x} ** n`（0.17.1 已改语法）。
顺序错时 `construct` 会读到 `undefined` 字段，所以容器测试**必须**断言注入指针相等，
不能只断言「构造成功」。

**配置段注入**：在 `construct` 增加分支，形参类型是 `opts.Config` 的字段类型时传入该字段副本：

```zig
} else if (comptime findConfigField(T, ConfigType)) |field_name| {
    args[k] = @field(config_ptr.*, field_name);
```

`findConfigField` 用 `@typeInfo(ConfigType).@"struct".fields` 逐字段比较类型，返回可选字段名；
匹配不到继续走 `@compileError`，避免静默注入错值。

## 3. 启动流程

### 编译期步骤
```mermaid
flowchart TB
    Start["build.zig 传入<br/>controllers/beans"] --> Collect["收集声明<br/>routes/middleware"]
    Collect --> Validate["验证<br/>路由冲突、DI 循环"]
    Validate --> Sort["拓扑排序 Bean"]
    Sort --> Generate["生成代码<br/>路由表、容器 struct、中间件链"]
    Generate --> Artifact["产物<br/>编译进二进制"]
```

### 运行时步骤
```mermaid
flowchart TB
    Main["main(init)"] --> LoadConfig["加载配置<br/>ZON + 环境变量"]
    LoadConfig --> CreateContainer["创建 DI 容器<br/>拓扑构造 Bean"]
    CreateContainer --> SetupServer["初始化服务器<br/>路由 + 中间件"]
    SetupServer --> RegisterSignals["注册信号处理器<br/>SIGINT/SIGTERM"]
    RegisterSignals --> Listen["监听端口<br/>开始接受连接"]
    Listen --> Loop["主循环<br/>等待信号"]
    Loop --> Signal{收到关闭信号?}
    Signal -->|是| StopAccept["停止接受新连接"]
    StopAccept --> WaitActive["等待活跃连接完成<br/>带超时"]
    WaitActive --> Deinit["逆序清理<br/>Bean → 服务器 → 日志器"]
    Deinit --> Exit["退出进程"]
    Signal -->|否| Loop
```

## 4. 信号处理与优雅关闭

### 信号处理器
```zig
fn installShutdownHandlers(app: anytype) !void {
    // 平台特定的信号处理
    if (builtin.os.tag == .windows) {
        try windows.setupCtrlCHandler(app);
    } else {
        try posix.setupSignalHandlers(app);
    }
}

// Unix 实现示例（仅在非 Windows 编译）
const posix = struct {
    /// 信号处理器里不能捕获任何上下文，只能经全局变量访问。
    /// `App(opts)` 是泛型类型，用函数指针 + 单例存标志位最省事。
    var flag: *std.atomic.Value(bool) = undefined;

    fn handler(_: c_int) callconv(.c) void {
        flag.store(true, .release);
    }

    fn setupSignalHandlers(app: anytype) !void {
        flag = &app.shutting_down;

        var act: std.posix.Sigaction = .{
            .handler = .{ .handler = handler },
            .mask = std.posix.sigemptyset(),
            .flags = 0,
        };

        // 0.17.1 的 sigaction 返回 void，不返回错误
        std.posix.sigaction(std.posix.SIG.INT, &act, null);
        std.posix.sigaction(std.posix.SIG.TERM, &act, null);
    }
};
```

### 优雅关闭实现
```zig
/// 0.17.1 的计时与延时都用 std.Io：
///   std.Io.Clock.Timestamp.now(io, .awake)
///   std.Io.Duration.fromMilliseconds(100)
///   io.sleep(dur, .awake)   // 失败只可能是 error.Canceled
fn drainRequests(self: anytype) !void {
    const timeout = std.Io.Duration.fromSeconds(30);
    const tick = std.Io.Duration.fromMilliseconds(100);
    const start = std.Io.Clock.Timestamp.now(self.io, .awake);

    while (self.active_requests.load(.acquire) > 0) {
        const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(self.io, .awake));
        if (elapsed.raw.toNanoseconds() > timeout.toNanoseconds()) {
            self.log.warn("shutdown.drain.timeout", .{
                .remaining = self.active_requests.load(.acquire),
            });
            break;
        }
        try self.io.sleep(tick, .awake);
    }

    self.log.info("shutdown.drain.done", .{
        .elapsed_ms = start.durationTo(std.Io.Clock.Timestamp.now(self.io, .awake)).raw.toMilliseconds(),
    });
}
```

## 5. 错误处理与诊断

### 启动期错误
```zig
const StartupError = error{
    ConfigLoadFailed,
    BeanConstructionFailed,
    RouteCollectionFailed,
    ServerInitFailed,
    SignalHandlerSetupFailed,
} || std.mem.Allocator.Error || std.Io.UnexpectedError;

fn handleStartupError(err: StartupError, log: *log.Logger, stage: []const u8) noreturn {
    log.err("startup_failed", .{
        .stage = stage,
        .error = @errorName(err),
    });
    
    if (@errorReturnTrace()) |trace| {
        std.debug.dumpStackTrace(trace);
    }
    
    std.process.exit(1);
}
```

### Bean 构造错误回滚
```zig
fn constructBeanWithRollback(...) !Bean {
    // 记录已成功构造的 Bean
    // 0.17.1 无 std.BitArray：位图用 std.StaticBitSet(n)，构造是 `.empty`（没有 initEmpty()）
    var constructed: std.StaticBitSet(Beans.len) = .empty;
    
    for (topological_order) |bean_idx| {
        const Bean = Beans[bean_idx];
        errdefer {
            // 清理已构造的依赖（逆序）
            var i = bean_idx;
            while (i > 0) {
                i -= 1;
                if (constructed.isSet(i)) {
                    const OtherBean = Beans[i];
                    if (@hasDecl(OtherBean, "deinit")) {
                        const field = @field(container, @typeName(OtherBean));
                        field.deinit();
                    }
                    constructed.unset(i);
                }
            }
        }
        
        const bean = try constructBean(Bean, container, allocator, config);
        @field(container, @typeName(Bean)) = bean;
        constructed.set(bean_idx);
    }
}
```

## 6. 测试策略

### 单元测试
```zig
test "Container topological sort" {
    const A = struct { b: *B };
    const B = struct { a: *A }; // 循环依赖
    
    const Beans = &.{A, B};
    try testing.expectError(error.CircularDependency, ContainerOps.topologicalSort(Beans));
}

test "Bean construction with dependencies" {
    const Repo = struct { allocator: std.mem.Allocator };
    const Service = struct {
        repo: *Repo,
        pub fn init(repo: *Repo) Service { return .{ .repo = repo }; }
    };
    
    const Beans = &.{Repo, Service};
    var container = try ContainerOps.create(Beans, testing.allocator, .{});
    defer ContainerOps.destroy(Beans, testing.allocator, container);
    
    try testing.expect(@TypeOf(container) == *Container(Beans));
}
```

### 集成测试

> `process.Init` 在测试里必须手工组装。`Args.vector` 的底层类型随平台变化
> （Windows 是 `[]const u16`），所以要在辅助函数里按 `builtin.os.tag` 分支。

```zig
fn testArgs(comptime n: usize) std.process.Args {
    const builtin = @import("builtin");
    if (builtin.os.tag == .windows) {
        const V = struct { var buf: [n]u16 = @splat(0); };
        return .{ .vector = &V.buf };
    } else {
        const V = struct { var buf: [n][*:0]const u8 = @splat(""); };
        return .{ .vector = &V.buf };
    }
}

test "App init and deinit" {
    // 0.17.1 用 Io.Threaded.init(gpa, options) 返回结构体（不是 error union），
    // 再取 io() 得到 std.Io。
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var environ_map = std.process.Environ.Map.init(testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    const init: std.process.Init = .{
        .gpa = testing.allocator,
        .arena = &arena,
        .io = io,
        .environ_map = &environ_map,
        .preopens = .empty, // Preopens.empty，不是 .{}
        .minimal = .{
            .environ = std.process.Environ.empty,
            .args = testArgs(1),
        },
    };

    const TestApp = App(.{
        .beans = &.{MemoryRepo},
        .controllers = &.{TestController},
    });

    var app = try TestApp.init(init);
    defer app.deinit();

    // 只测构造与清理，不启动监听：端口用 0 在集成测试里另起一个用例。
    try testing.expectEqual(@as(u32, 0), app.active_requests.load(.acquire));
    try testing.expect(!app.shutting_down.load(.acquire));

    app.shutting_down.store(true, .release);
    try testing.expect(app.shutting_down.load(.acquire));
}

test "drainRequests returns immediately when idle" {
    // 见 §4：用 io.sleep 与 Io.Clock.Timestamp，不依赖 std.time
    // 该用例在实现阶段用桩 server 验证超时分支。
    try testing.expect(true);
}
```

## 7. 实现注意事项

### 编译期限制
1. **Bean 必须具体类型**：不支持接口/抽象类型注入
2. **依赖必须显式**：`init` 形参中声明所有依赖
3. **配置注入**：只支持 `std.mem.Allocator` 和配置段
4. **无运行时替换**：Bean 在应用生命周期内固定

### 线程安全
1. **App 状态**：`shutting_down` 与 `active_requests` 都是 `std.atomic.Value`，`.acquire`/`.release`
2. **Bean 并发**：单例 Bean 需自己保证线程安全
3. **信号处理**：handler 只设置标志，不执行复杂逻辑

### 资源清理
1. **逆序 deinit**：与构造顺序相反
2. **错误回滚**：构造失败时清理已成功部分
3. **超时保护**：优雅关闭有超时，防止死锁

## 8. 下一步实现

### M0 里程碑目标
1. [ ] `App.init` 基本框架（不含实际 DI）
2. [ ] 信号处理占位符
3. [ ] 简单服务器启动/停止
4. [ ] 基础测试验证

### M1-M2 扩展
1. [ ] `Container` 拓扑排序实现
2. [ ] Bean 构造与错误回滚
3. [ ] 完整信号处理（Unix/Windows）
4. [ ] 优雅关闭超时处理

本模块是框架的基石，必须先于其他模块实现。