//! 组合根：选定仓储实现，实例化服务与控制器，声明配置、Bean 与中间件。
//!
//! 这是唯一同时知道 web、业务、基础设施三层的文件。依赖方向（build.zig 强制）：
//!
//!   app ──▶ controller ──▶ user_service ──▶ user_domain
//!    │          │                              ▲
//!    │          └──▶ portico                   │
//!    └──────────────▶ user_repo ───────────────┘
//!
//! `user_service`、`user_repo`、`user_domain` 都没有 `portico` 依赖。
const portico = @import("portico");
const service = @import("user_service");
const MemoryUserRepo = @import("user_repo");
const controller = @import("features/user/controller.zig");

pub const Config = struct {
    server: struct {
        host: []const u8 = "127.0.0.1",
        port: u16 = 8080,
    } = .{},
    limits: struct {
        body_bytes: usize = 64 * 1024,
    } = .{},
};

/// 换存储只改这一行。
pub const UserRepo = MemoryUserRepo;
pub const UserService = service.UserService(UserRepo);
pub const UserController = controller.UserController(UserService);

const spec: portico.Spec = .{
    .beans = &.{ UserRepo, UserService },
    .config = Config,
    .middleware = &.{ portico.mw.TraceId, portico.mw.Recover },
};

pub const App = portico.App(spec, portico.collectRoutes(spec, &.{UserController}));

/// 服务器选项由配置派生：端口与请求体上限都是外部化配置。
pub fn serverOptions(cfg: Config) portico.Options {
    return .{
        .host = cfg.server.host,
        .port = cfg.server.port,
        .body_limit = cfg.limits.body_bytes,
    };
}

test {
    _ = controller;
}
