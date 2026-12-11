//! portico —— 一个 Zig 的 HTTP API 框架。
//!
//! 用法概要：控制器里声明路由，handler 从请求提取参数并返回可自动转成响应的值，
//! 中间件按声明顺序包裹处理链，配置从外部文件与环境变量加载。
//!
//! 这是面向应用的**唯一公开入口**，只做转发与别名。
//! 分层见 docs/03-概要设计.md §1：
//!
//!   app (组合根)  →  server (监听/连接)  →  base (选项/关闭)  →  std
//!
//! 依赖方向由 build.zig 的模块 imports 强制，应用不导入包内文件。
const std = @import("std");

const app = @import("app");
const di = @import("di");
const extract = @import("extract");
const middleware = @import("middleware");
const logger = @import("log");
const config_mod = @import("config");
const testing_mod = @import("testing");
const response = @import("response");
const server = @import("server");
const base = @import("base");
const router = @import("router");
const core = @import("core");

pub const App = app.App;
pub const Server = server.Server;
pub const RequestGuard = server.dispatch.RequestGuard;
pub const Options = base.Options;

/// Runs a repeatable operation with caller-selected retry delays and cancellation.
pub const retry = base.retry;
pub const parallelFor = base.parallel.parallelFor;
pub const BatchStats = base.parallel.BatchStats;

// --- 路由声明 ---------------------------------------------------------------
// 控制器里写 `pub const routes = .{ portico.get("/users/{id}", show) };`
pub const route = router.declaration.route;
pub const get = router.declaration.get;
pub const post = router.declaration.post;
pub const put = router.declaration.put;
pub const patch = router.declaration.patch;
pub const delete = router.declaration.delete;

/// 路由表条目。
pub const RouteEntry = router.declaration.Entry;
/// 应用规格：Bean 列表与配置类型。
pub const Spec = app.Spec;
/// 配置类型（默认空结构体，可被 `Spec.config` 替换）。
pub const EmptyConfig = struct {};
/// 收集控制器路由表：编译期完成冲突检测与 handler 形参校验，
/// 并为每条路由生成调用器。
pub const collectRoutes = app.collectRoutes;

/// 依赖注入容器（高级用法与测试）。
pub const Container = di.Container;

// --- 日志 -----------------------------------------------------------------
pub const log = struct {
    pub const Logger = logger.Logger;
    pub const Level = logger.Level;
    pub const LevelControl = logger.LevelControl;
    pub const Sink = logger.Sink;
    pub const WriterSink = logger.WriterSink;
    pub const CapturingSink = logger.CapturingSink;
    pub const RotatingFileSink = logger.RotatingFileSink;
    pub const TraceId = logger.TraceId;
    pub const Safe = logger.Safe;
    pub const RedactMode = logger.RedactMode;

    /// 显式标记可安全记录的事件名。
    pub const safe = logger.Safe.init;
};

// --- 配置 -----------------------------------------------------------------
pub const config = config_mod;

// --- 测试工具 -------------------------------------------------------------
/// 内存请求客户端与测试夹具：不开端口驱动完整链路。见 `testing.TestApp`。
pub const testing = testing_mod;

// --- 中间件 ---------------------------------------------------------------
pub const mw = struct {
    /// 编译期中间件链。
    pub const Chain = middleware.Chain;
    /// 中间件可见的请求上下文。
    pub const Context = middleware.Context;
    /// 继续调用链。
    pub const Next = middleware.Next;
    /// 请求级 trace id 存储。
    pub const TraceStorage = middleware.TraceStorage;

    /// 为每个请求生成 trace id，并回写 `x-trace-id` 响应头。
    pub const TraceId = middleware.TraceId;
    /// 记录每个请求的耗时。
    pub const AccessLog = middleware.AccessLog;
    /// 兜底未映射错误。
    pub const Recover = middleware.Recover;
};

// --- 通用契约 -------------------------------------------------------------
/// 跨层基础契约。service/dao 不依赖 portico 时直接导入 `core` 模块。
pub const core_contracts = core;
/// 分页查询：页码从 1 开始，`normalized()` 夹紧非法值与上限。
pub const PageQuery = core.PageQuery;
/// 分页结果：dao 返回 `PageResult(Entity)`，controller 用 `map` 转成 `PageResult(Vo)`。
pub const PageResult = core.PageResult;
/// 错误码表条目：(code, HTTP 状态, message)。
pub const ErrorEntry = core.ErrorEntry;
/// 把模块错误集与错误码表绑定，在 `Spec.errors` 注册。
pub const ErrorCatalog = core.ErrorCatalog;
/// 字段校验错误收集器。
pub const ValidationErrors = core.ValidationErrors;
/// 错误响应体：`{"code","message","trace_id","errors"?}`。
pub const ErrorResponse = core.ErrorResponse;

// --- 错误 -------------------------------------------------------------------
/// handler 可返回的错误集。
pub const Error = response.Error;

// --- 提取器 ---------------------------------------------------------------
/// 路径参数 `{name}`。
pub const Path = extract.Path;
/// 查询参数。
pub const Query = extract.Query;
/// JSON 请求体。
pub const Json = extract.Json;
/// URL-encoded form body decoded into a request-scoped structure.
pub const Form = extract.Form;
/// 单个请求头。
pub const Header = extract.Header;
/// 字段校验收集器提取器。
pub const Validation = extract.Validation;
/// 请求级分配器提取器。
pub const RequestArena = extract.RequestArena;

// --- 响应 -----------------------------------------------------------------
/// JSON 响应体。
pub const json = response.Json;
/// Writer accepted by custom response types.
pub const ResponseWriter = response.Writer;
/// 指定状态码的响应包装。
pub const withStatus = response.Status2;
/// 201 Created。
pub const Created = response.Created;
/// 202 Accepted。
pub const Accepted = response.Accepted;
/// 纯文本响应。
pub const Text = response.Text;
/// Already-rendered HTML whose bytes outlive response writing.
pub const Html = response.html.Html;
/// Context-specific HTML escaping helpers.
pub const html = response.html;
/// Empty 303 response to a validated same-origin path.
pub const SeeOther = response.SeeOther;
/// Compile-time resource response with no-cache.
pub const Embedded = response.Embedded;
/// Compile-time resource response with an explicit cache policy.
pub const EmbeddedWithCache = response.EmbeddedWithCache;
/// 204 无正文。
pub const NoContent = response.NoContent;

/// 路径模板切分与匹配（测试与高级用法）。
pub const pattern = router.pattern;

/// HTTP 方法与状态码别名，省得应用到处 `@import("std")`。
pub const Method = std.http.Method;
pub const Status = std.http.Status;
