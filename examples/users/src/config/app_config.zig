//! 用户服务的配置与监听选项映射。
//! 字段结构与 resources/application.zon 一致；环境变量 `APP_<SECTION>_<FIELD>`
//! 与命令行 `--<section>.<field>=` 可覆盖任一字段。
const portico = @import("portico");

pub const DatabaseConfig = struct {
    host: []const u8 = "127.0.0.1",
    port: u16 = 3306,
    database: []const u8 = "portico",
    username: []const u8 = "root",
    password: []const u8 = "",
    pool_size: u16 = 5,
};

pub const AppConfig = struct {
    server: struct {
        host: []const u8 = "127.0.0.1",
        port: u16 = 8080,
    } = .{},
    limits: struct {
        body_bytes: usize = 64 * 1024,
    } = .{},
    database: DatabaseConfig = .{},
};

/// 服务器选项由配置派生：端口与请求体上限都是外部化配置。
pub fn serverOptions(cfg: AppConfig) portico.Options {
    return .{
        .host = cfg.server.host,
        .port = cfg.server.port,
        .body_limit = cfg.limits.body_bytes,
    };
}
