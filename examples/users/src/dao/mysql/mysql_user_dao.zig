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

/// 插入用户，返回新建记录。
pub fn insert(self: *MysqlUserDao, rec: user_dao.NewUser) user_dao.Error!User {
    var arena = std.heap.ArenaAllocator.init(self.db.allocator);
    defer arena.deinit();
    const existing = self.db.queryOne(
        struct { email: []const u8 },
        "SELECT email FROM users WHERE email = ?",
        .{rec.email},
        arena.allocator(),
    ) catch return error.OutOfMemory;
    if (existing != null) return error.DuplicateEmail;

    const result = self.db.exec(
        "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
        .{ rec.name, rec.email, &rec.password_hash },
    ) catch return error.OutOfMemory;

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

/// 分页查询。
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
        query,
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

/// 按 ID 删除。
pub fn deleteById(self: *MysqlUserDao, id: UserId) bool {
    const result = self.db.exec(
        "DELETE FROM users WHERE id = ?",
        .{id},
    ) catch return false;
    return result.affected_rows > 0;
}

const DbUser = struct {
    id: u64,
    name: []const u8,
    email: []const u8,
    password_hash: []const u8,
};

fn toUser(r: DbUser) User {
    var hash: domain.PasswordHash = undefined;
    if (r.password_hash.len == 64) {
        @memcpy(&hash, r.password_hash[0..64]);
    } else {
        @memset(&hash, '0');
    }
    return .{
        .id = r.id,
        .name = r.name,
        .email = r.email,
        .password_hash = hash,
    };
}

comptime {
    user_dao.assertImpl(MysqlUserDao);
}
