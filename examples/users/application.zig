//! 应用组合根：
//! 选定 DAO 实现，实例化 service 与 controller，声明 Bean、配置、中间件。
//! 唯一同时看到所有层的模块。
//!
//!   controller ──▶ service ──▶ dao(接口) ──▶ domain
//!       │                         ▲
//!       │          dao/memory ────┘  （默认）
//!       │          dao/mysql  ────┘  （-Dsql=true 编译时可选）
//!       └──▶ portico（按 Spec.errors 里的错误码表写错误响应）
const portico = @import("portico");
const app_config = @import("app_config");
const user_service = @import("user_service");
const controller = @import("controller");
const MemoryUserDao = @import("memory_user_dao");
// 使用 MySQL 时：取消下行注释，将 UserDao 改为 MysqlUserDao，编译加 -Dsql=true。
// const MysqlUserDao = @import("mysql_user_dao");

pub const AppConfig = app_config.AppConfig;
pub const serverOptions = app_config.serverOptions;

/// 换存储只改这一行：MemoryUserDao ↔ MysqlUserDao。
pub const UserDao = MemoryUserDao;
pub const UserService = user_service.UserService(UserDao);
pub const UserController = controller.UserController(UserService);
const UserPageController = controller.UserPageController(UserService);

/// 业务错误码表（src/exception/user_error.zig）。注册后 handler 可直接 `try svc.xxx()`，
/// 框架按表写出 `{"code","message","trace_id","errors"?}`。
pub const errors = user_service.catalog;

const spec: portico.Spec = .{
    .beans = &.{ UserDao, UserService },
    .config = AppConfig,
    .middleware = &.{ portico.mw.TraceId, portico.mw.Recover },
    .errors = &.{user_service.catalog},
};

pub const App = portico.App(spec, portico.collectRoutes(spec, &.{
    UserController,
    UserPageController,
}));
