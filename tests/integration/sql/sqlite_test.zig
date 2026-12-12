//! SQLite 后端集成测试。使用内存数据库，无需外部依赖。
const std = @import("std");
const sql = @import("portico_sql");
const log = @import("log");
const testing = std.testing;

const Db = sql.Db(.sqlite);

const User = struct {
    id: i64,
    name: []const u8,
    email: []const u8,

    pub const table = "users";
    pub const primary_key = "id";
};

const UserMapper = sql.Mapper(User, .sqlite);

fn freshDb() !Db {
    var db = try Db.init(testing.allocator, testing.io, log.Logger.init(testing.io, .debug), .{ .path = ":memory:" });
    _ = try db.exec(
        "CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL)",
        .{},
    );
    return db;
}

test "sqlite: exec insert and queryOne" {
    var db = try freshDb();
    defer db.deinit();

    const ins = try db.exec(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        .{ "Test", "test@example.com" },
    );
    try testing.expect(ins.affected_rows == 1);
    try testing.expect(ins.last_insert_id > 0);

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const user = try db.queryOne(
        User,
        "SELECT id, name, email FROM users WHERE id = ?",
        .{ins.last_insert_id},
        arena.allocator(),
    );
    try testing.expect(user != null);
    try testing.expectEqualStrings("Test", user.?.name);
    try testing.expectEqualStrings("test@example.com", user.?.email);
}

test "sqlite: query multiple rows" {
    var db = try freshDb();
    defer db.deinit();

    _ = try db.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "A", "a@x.io" });
    _ = try db.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "B", "b@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const users = try db.query(
        User,
        "SELECT id, name, email FROM users ORDER BY name",
        .{},
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 2), users.len);
    try testing.expectEqualStrings("A", users[0].name);
    try testing.expectEqualStrings("B", users[1].name);
}

test "sqlite: page" {
    var db = try freshDb();
    defer db.deinit();

    _ = try db.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "A", "a@x.io" });
    _ = try db.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "B", "b@x.io" });
    _ = try db.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "C", "c@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const core = @import("core");
    const p = try db.page(
        User,
        "SELECT id, name, email FROM users ORDER BY name",
        .{},
        core.PageQuery{ .page = 1, .page_size = 2 },
        arena.allocator(),
    );
    try testing.expectEqual(@as(usize, 3), p.total);
    try testing.expectEqual(@as(usize, 2), p.records.len);
    try testing.expectEqualStrings("A", p.records[0].name);
}

test "sqlite: transaction commit and rollback" {
    var db = try freshDb();
    defer db.deinit();

    // 提交
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "Committed", "c@x.io" });
        try tx.commit();
    }

    // 回滚
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "Rolled", "r@x.io" });
    }

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const users = try db.query(User, "SELECT id, name, email FROM users", .{}, arena.allocator());
    try testing.expectEqual(@as(usize, 1), users.len);
    try testing.expectEqualStrings("Committed", users[0].name);
}

test "sqlite: transaction query inside tx" {
    var db = try freshDb();
    defer db.deinit();

    var tx = try db.begin();
    defer tx.deinit();
    _ = try tx.exec("INSERT INTO users (name, email) VALUES (?, ?)", .{ "InTx", "tx@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const found = try tx.queryOne(
        User,
        "SELECT id, name, email FROM users WHERE name = ?",
        .{"InTx"},
        arena.allocator(),
    );
    try testing.expect(found != null);
    try testing.expectEqualStrings("InTx", found.?.name);
    try tx.commit();
}

test "sqlite: mapper count and existsById" {
    var db = try freshDb();
    defer db.deinit();

    var mapper = UserMapper.init(&db);

    // 空表
    const c0 = try mapper.count();
    try testing.expectEqual(@as(u64, 0), c0);

    _ = try mapper.insert(.{ "Alice", "alice@x.io" });
    _ = try mapper.insert(.{ "Bob", "bob@x.io" });

    const c2 = try mapper.count();
    try testing.expectEqual(@as(u64, 2), c2);

    // existsById
    const exists = try mapper.existsById(1);
    try testing.expect(exists);
    const not_exists = try mapper.existsById(99999);
    try testing.expect(!not_exists);
}

test "sqlite: mapper batchInsert" {
    var db = try freshDb();
    defer db.deinit();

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

test "sqlite: mapper findWhere" {
    var db = try freshDb();
    defer db.deinit();

    var mapper = UserMapper.init(&db);
    _ = try mapper.insert(.{ "Alice", "alice@x.io" });
    _ = try mapper.insert(.{ "Bob", "bob@y.io" });
    _ = try mapper.insert(.{ "Charlie", "charlie@x.io" });

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();

    const x_users = try mapper.findWhere("email LIKE ?", .{"%@x.io"}, arena.allocator());
    try testing.expectEqual(@as(usize, 2), x_users.len);
}

test "sqlite: mapper findPageWhere" {
    var db = try freshDb();
    defer db.deinit();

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

test "sqlite: mapper findById insert deleteById" {
    var db = try freshDb();
    defer db.deinit();

    var mapper = UserMapper.init(&db);
    const new_id = try mapper.insert(.{ "MapperUser", "m@x.io" });
    try testing.expect(new_id > 0);

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const found = try mapper.findById(@intCast(new_id), arena.allocator());
    try testing.expect(found != null);
    try testing.expectEqualStrings("MapperUser", found.?.name);

    const deleted = try mapper.deleteById(@intCast(new_id));
    try testing.expect(deleted);

    const gone = try mapper.findById(@intCast(new_id), arena.allocator());
    try testing.expect(gone == null);
}
