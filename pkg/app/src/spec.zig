const di = @import("di");
const router = @import("router");
const log_mod = @import("log");
const Entry = router.declaration.Entry;

/// 应用的编译期规格。
pub const Spec = struct {
    /// 托管的 Bean 类型列表。顺序无关：按依赖拓扑排序后构造。
    beans: []const type = &.{},
    /// 配置结构体类型。其字段类型可被 Bean 与 handler 形参注入。
    config: type = struct {},
    /// 全局中间件链，按声明顺序包裹全部路由。
    /// 每个元素必须提供 `pub fn around(ctx: *Context, next: Next) Error!void`。
    middleware: []const type = &.{},
    /// 默认日志级别。可通过 `initWithLogger` 在构造 Bean 前装配输出与级别控制。
    log_level: log_mod.Level = .info,
    /// Record matched HTTP routes through the application log sink.
    request_logging: bool = false,
    /// Polling routes may omit successful completions; failures are still logged.
    quiet_request_routes: []const []const u8 = &.{},
    /// 业务错误码表（`core.ErrorCatalog(...)`），对应全局异常处理。
    /// handler 直接返回表内错误，框架写出 `{"code","message","trace_id"}`。
    errors: []const type = &.{},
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
