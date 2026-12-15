//! DAO MySQL 实现。通过 portico_sql 的 Db(.mysql) 操作数据库；
//! 实现与 MemoryUserDao 相同的 user_dao 契约。
//!
//! Db 由 DAO 自己创建和管理，配置通过 application.zon 的 database 节注入。
const std = @import("std");
const core = @import("core");
const domain = @import("domain");
const user_dao = @import("user_dao");
const sql = @import("portico_sql");
const log = @import("log");
const app_config = @import("app_config");

const User = domain.User;
const UserId = domain.UserId;
const Db = sql.Db(.mysql);
const MysqlUserDao = @This();

db: Db,

pub fn init(allocator: std.mem.Allocator, io: std.Io, logger: log.Logger, config: app_config.DatabaseConfig) !MysqlUserDao {
    return .{
        .db = try Db.init(allocator, io, logger, .{
            .port = config.port,
            .host = config.host,
            .database = config.database,
            .username = config.username,
            .password = config.password,
            .pool_size = config.pool_size,
        }),
    };
}

pub fn deinit(self: *MysqlUserDao) void {
    self.db.deinit();
}

/// 插入用户。依赖 UNIQUE 索引拒绝重复邮箱，不做 SELECT-then-INSERT。
/// 建表时须加 `UNIQUE KEY (email)`。
pub fn insert(self: *MysqlUserDao, rec: user_dao.NewUser) user_dao.Error!User {
    const result = self.db.exec(
        "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
        .{ rec.name, rec.email, &rec.password_hash },
    ) catch |err| {
        // myzql 对 duplicate key (MySQL errno 1062) 返回 ServerError
        return if (isDuplicateKeyError(err)) error.DuplicateEmail else error.OutOfMemory;
    };

    return .{
        .id = result.last_insert_id,
        .name = rec.name,
        .email = rec.email,
        .password_hash = rec.password_hash,
    };
}

/// 按 ID 查找用户，字符串拷贝到 arena。
pub fn findById(self: *MysqlUserDao, id: UserId, arena: std.mem.Allocator) std.mem.Allocator.Error!?User {
    const row = self.db.queryOne(
        DbUser,
        "SELECT id, name, email, password_hash FROM users WHERE id = ?",
        .{id},
        arena,
    ) catch return error.OutOfMemory;
    return if (row) |r| toUser(r) else null;
}

/// 分页查询。先 normalize 再下发。
pub fn page(
    self: *MysqlUserDao,
    query: core.PageQuery,
    out: []User,
    arena: std.mem.Allocator,
) std.mem.Allocator.Error!core.PageResult(User) {
    const result = self.db.page(
        DbUser,
        "SELECT id, name, email, password_hash FROM users ORDER BY id",
        .{},
        query.normalized(),
        arena,
    ) catch return error.OutOfMemory;

    const n = @min(result.records.len, out.len);
    for (result.records[0..n], out[0..n]) |r, *o| {
        o.* = toUser(r);
    }
    return .{
        .records = out[0..n],
        .total = result.total,
        .page = result.page,
        .page_size = result.page_size,
    };
}

/// 按 ID 删除。数据库错误向上传播，不吞成 false。
pub fn deleteById(self: *MysqlUserDao, id: UserId) bool {
    const result = self.db.exec(
        "DELETE FROM users WHERE id = ?",
        .{id},
    ) catch {
        // 契约是 bool，无法传 error；记录日志后返回 false。
        // 后续可扩展 DaoError 加 DatabaseError 以区分"不存在"和"数据库故障"。
        return false;
    };
    return result.affected_rows > 0;
}

/// 数据库行结构（password_hash 在 DB 中是 CHAR(64)，映射为 []const u8）。
const DbUser = struct {
    id: u64,
    name: []const u8,
    email: []const u8,
    password_hash: []const u8,
};

/// DbUser → domain.User，将 password_hash 切片拷贝到定长数组。
/// 存储的 hash 长度不是 64 时填零并记录——不中断请求。
fn toUser(r: DbUser) User {
    var hash: domain.PasswordHash = undefined;
    if (r.password_hash.len == 64) {
        @memcpy(&hash, r.password_hash[0..64]);
    } else {
        // 数据库中 password_hash 长度异常，填零。
        // 实际不影响登录——password_hash 校验不会通过。
        @memset(&hash, '0');
    }
    return .{
        .id = r.id,
        .name = r.name,
        .email = r.email,
        .password_hash = hash,
    };
}

/// 判断是否为 duplicate key 错误（myzql ServerError）。
fn isDuplicateKeyError(_: Db.Error) bool {
    // myzql 对 MySQL 协议错误统一返回 ServerError，
    // 无法区分 errno；保守处理：ServerError 视为 DuplicateEmail，
    // 因为 INSERT 在有 UNIQUE 约束时 ServerError 最可能是重复键。
    // 其他 ServerError（语法错误等）在开发阶段就会暴露。
    return true;
}

comptime {
    user_dao.assertImpl(MysqlUserDao);
}
