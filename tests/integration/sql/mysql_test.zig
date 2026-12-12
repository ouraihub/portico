//! Fixed MySQL backend regression tests. Use a disposable portico_contract schema.
const std = @import("std");
const sql = @import("portico_sql");
const log = @import("log");
const testing = std.testing;
const options = @import("contract_options");

const Db = sql.Db(.mysql);

const User = struct {
    id: u64,
    name: []const u8,
    email: []const u8,

    pub const table = "portico_mapper_users";
    pub const primary_key = "id";
};

const UserMapper = sql.Mapper(User, .mysql);

fn fixture() !Db {
    const port = options.mysql_port orelse return error.SkipZigTest;
    var db = try Db.init(testing.allocator, testing.io, log.Logger.init(testing.io, .err), .{
        .port = port,
        .host = "localhost",
        .username = "portico_test",
        .password = "portico-disposable-contract-test",
        .database = "portico_contract",
        .tls = options.mysql_ca != null,
        .tls_ca = options.mysql_ca,
    });
    errdefer db.deinit();
    _ = try db.exec("CREATE TABLE IF NOT EXISTS portico_mapper_users (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), email VARCHAR(100))", .{});
    return db;
}

test "mysql: exec insert and queryOne" {
    var db = try fixture();
    defer db.deinit();

    // 清表
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    // 插入
    const ins = try db.exec(
        "INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)",
        .{ "Test", "test@example.com" },
    );
    try testing.expect(ins.affected_rows == 1);
    try testing.expect(ins.last_insert_id > 0);

    // 单行查询
    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const user = try db.queryOne(
        User,
        "SELECT id, name, email FROM portico_mapper_users WHERE id = ?",
        .{ins.last_insert_id},
        arena.allocator(),
    );
    try testing.expect(user != null);
    try testing.expectEqualStrings("Test", user.?.name);
    try testing.expectEqualStrings("test@example.com", user.?.email);
}

test "mysql: query multiple rows" {
    var db = try fixture();
    defer db.deinit();

    _ = try db.exec("DELETE FROM portico_mapper_users", .{});
    _ = try db.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "A", "a@x.io" });
    _ = try db.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "B", "b@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const portico_mapper_users = try db.query(
        User,
        "SELECT id, name, email FROM portico_mapper_users ORDER BY name",
        .{},
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 2), portico_mapper_users.len);
    try testing.expectEqualStrings("A", portico_mapper_users[0].name);
    try testing.expectEqualStrings("B", portico_mapper_users[1].name);
}

test "mysql: page" {
    var db = try fixture();
    defer db.deinit();

    _ = try db.exec("DELETE FROM portico_mapper_users", .{});
    _ = try db.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "A", "a@x.io" });
    _ = try db.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "B", "b@x.io" });
    _ = try db.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "C", "c@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const core = @import("core");

    // 第一页：2 条
    const p1 = try db.page(
        User,
        "SELECT id, name, email FROM portico_mapper_users ORDER BY name",
        .{},
        core.PageQuery{ .page = 1, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p1.total);
    try testing.expectEqual(@as(usize, 2), p1.records.len);
    try testing.expectEqualStrings("A", p1.records[0].name);
    try testing.expectEqualStrings("B", p1.records[1].name);
    try testing.expectEqual(@as(usize, 2), p1.totalPages());

    // 第二页：1 条
    const p2 = try db.page(
        User,
        "SELECT id, name, email FROM portico_mapper_users ORDER BY name",
        .{},
        core.PageQuery{ .page = 2, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p2.total);
    try testing.expectEqual(@as(usize, 1), p2.records.len);
    try testing.expectEqualStrings("C", p2.records[0].name);

    // 超出范围：空
    const p3 = try db.page(
        User,
        "SELECT id, name, email FROM portico_mapper_users ORDER BY name",
        .{},
        core.PageQuery{ .page = 99, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p3.total);
    try testing.expectEqual(@as(usize, 0), p3.records.len);
}

test "mysql: transaction commit and rollback" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    // 提交的事务
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "Committed", "c@x.io" });
        try tx.commit();
    }

    // 回滚的事务
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec("INSERT INTO portico_mapper_users (name, email) VALUES (?, ?)", .{ "Rolled", "r@x.io" });
        // 不 commit，deinit 自动 rollback
    }

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const portico_mapper_users = try db.query(User, "SELECT id, name, email FROM portico_mapper_users", .{}, arena.allocator());
    try testing.expectEqual(@as(usize, 1), portico_mapper_users.len);
    try testing.expectEqualStrings("Committed", portico_mapper_users[0].name);
}

test "mysql: mapper count and existsById" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    var mapper = UserMapper.init(&db);

    // 空表
    const c0 = try mapper.count();
    try testing.expectEqual(@as(u64, 0), c0);

    const id1 = try mapper.insert(.{ "Alice", "alice@x.io" });
    _ = try mapper.insert(.{ "Bob", "bob@x.io" });

    const c2 = try mapper.count();
    try testing.expectEqual(@as(u64, 2), c2);

    // existsById
    const exists = try mapper.existsById(id1);
    try testing.expect(exists);
    const not_exists = try mapper.existsById(99999);
    try testing.expect(!not_exists);
}

test "mysql: mapper batchInsert" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    var mapper = UserMapper.init(&db);
    const rows = [_]UserMapper.Meta.InsertTuple{
        .{ "Batch1", "b1@x.io" },
        .{ "Batch2", "b2@x.io" },
        .{ "Batch3", "b3@x.io" },
    };
    const inserted = try mapper.batchInsert(&rows);
    try testing.expectEqual(@as(u64, 3), inserted);

    const total = try mapper.count();
    try testing.expectEqual(@as(u64, 3), total);
}

test "mysql: mapper findWhere" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    var mapper = UserMapper.init(&db);
    _ = try mapper.insert(.{ "Alice", "alice@x.io" });
    _ = try mapper.insert(.{ "Bob", "bob@y.io" });
    _ = try mapper.insert(.{ "Charlie", "charlie@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();

    const x_users = try mapper.findWhere("email LIKE ?", .{"%@x.io"}, arena.allocator());
    try testing.expectEqual(@as(usize, 2), x_users.len);
}

test "mysql: mapper findPageWhere" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    var mapper = UserMapper.init(&db);
    _ = try mapper.insert(.{ "A1", "a1@x.io" });
    _ = try mapper.insert(.{ "A2", "a2@x.io" });
    _ = try mapper.insert(.{ "A3", "a3@x.io" });
    _ = try mapper.insert(.{ "B1", "b1@y.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const core = @import("core");

    const p = try mapper.findPageWhere(
        "email LIKE ?",
        .{"%@x.io"},
        core.PageQuery{ .page = 1, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p.total);
    try testing.expectEqual(@as(usize, 2), p.records.len);

    // 第二页
    const p2 = try mapper.findPageWhere(
        "email LIKE ?",
        .{"%@x.io"},
        core.PageQuery{ .page = 2, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p2.total);
    try testing.expectEqual(@as(usize, 1), p2.records.len);
}

test "mysql: mapper findById insert deleteById" {
    var db = try fixture();
    defer db.deinit();
    _ = try db.exec("DELETE FROM portico_mapper_users", .{});

    var mapper = UserMapper.init(&db);

    const new_id = try mapper.insert(.{ "MapperUser", "m@x.io" });
    try testing.expect(new_id > 0);

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const found = try mapper.findById(new_id, arena.allocator());
    try testing.expect(found != null);
    try testing.expectEqualStrings("MapperUser", found.?.name);

    const deleted = try mapper.deleteById(new_id);
    try testing.expect(deleted);

    const gone = try mapper.findById(new_id, arena.allocator());
    try testing.expect(gone == null);
}
