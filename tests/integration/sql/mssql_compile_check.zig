//! SQL Server 后端编译检查。不需要 SQL Server 实例，只验证代码能通过编译。
const std = @import("std");
const sql = @import("portico_sql");

const Db = sql.Db(.mssql);
const User = struct {
    id: i64,
    name: []const u8,
    email: []const u8,
    pub const table = "users";
};
const UserMapper = sql.Mapper(User, .mssql);

test "mssql: types compile" {
    // 验证类型存在且字段齐全
    try std.testing.expect(@sizeOf(Db) > 0);
    try std.testing.expect(@sizeOf(Db.Tx) > 0);
    try std.testing.expect(@sizeOf(Db.Error) > 0);
    try std.testing.expect(@sizeOf(UserMapper) > 0);
    try std.testing.expect(@sizeOf(UserMapper.Meta.InsertTuple) > 0);

    // 验证 Db 有全部公开方法（取声明名即可触发编译）
    try std.testing.expect(@hasDecl(Db, "init"));
    try std.testing.expect(@hasDecl(Db, "deinit"));
    try std.testing.expect(@hasDecl(Db, "query"));
    try std.testing.expect(@hasDecl(Db, "queryOne"));
    try std.testing.expect(@hasDecl(Db, "exec"));
    try std.testing.expect(@hasDecl(Db, "page"));
    try std.testing.expect(@hasDecl(Db, "begin"));

    // 验证 Tx 有全部方法
    try std.testing.expect(@hasDecl(Db.Tx, "query"));
    try std.testing.expect(@hasDecl(Db.Tx, "queryOne"));
    try std.testing.expect(@hasDecl(Db.Tx, "exec"));
    try std.testing.expect(@hasDecl(Db.Tx, "commit"));
    try std.testing.expect(@hasDecl(Db.Tx, "deinit"));

    // 验证 Mapper 有全部方法
    try std.testing.expect(@hasDecl(UserMapper, "findById"));
    try std.testing.expect(@hasDecl(UserMapper, "findAll"));
    try std.testing.expect(@hasDecl(UserMapper, "findPage"));
    try std.testing.expect(@hasDecl(UserMapper, "insert"));
    try std.testing.expect(@hasDecl(UserMapper, "updateById"));
    try std.testing.expect(@hasDecl(UserMapper, "deleteById"));
    try std.testing.expect(@hasDecl(UserMapper, "count"));
    try std.testing.expect(@hasDecl(UserMapper, "existsById"));
    try std.testing.expect(@hasDecl(UserMapper, "batchInsert"));
    try std.testing.expect(@hasDecl(UserMapper, "findWhere"));
    try std.testing.expect(@hasDecl(UserMapper, "findPageWhere"));
}
