const std = @import("std");
const sql = @import("portico_sql");
const Logger = @import("log").Logger;
const options = @import("contract_options");
const testing = std.testing;

const Row = struct { id: i64, label: []const u8, payload: ?sql.Blob };
const select = "SELECT id, label, payload FROM portico_source_contract ORDER BY id";
const insert = "INSERT INTO portico_source_contract (id, label, payload) VALUES (?, ?, ?)";
const mysql_setup = "CREATE TABLE portico_source_contract (id BIGINT PRIMARY KEY, label VARCHAR(100) NOT NULL, payload MEDIUMBLOB) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

fn checkContract(db: *sql.DataSource, setup: []const u8) !void {
    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const a = arena.allocator();
    _ = try db.exec(setup, .{});
    defer _ = db.exec("DROP TABLE portico_source_contract", .{}) catch {};
    const bytes = [_]u8{ 0, 255, 128, 0, 10 };
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec(insert, .{ @as(i64, 1), "工作台", sql.Blob{ .bytes = &bytes } });
        _ = try tx.exec(insert, .{ @as(i64, 2), "empty", @as(?sql.Blob, .{ .bytes = "" }) });
        _ = try tx.exec(insert, .{ @as(i64, 3), "null", @as(?sql.Blob, null) });
        const item = (try tx.queryOne(Row, "SELECT id, label, payload FROM portico_source_contract WHERE id = ?", .{@as(i64, 1)}, a)).?;
        try testing.expectEqualSlices(u8, &bytes, item.payload.?.bytes);
        try testing.expectEqual(@as(usize, 3), (try tx.query(Row, select, .{}, a)).len);
        try tx.commit();
    }
    {
        var tx = try db.begin();
        defer tx.deinit();
        _ = try tx.exec(insert, .{ @as(i64, 4), "rolled back", @as(?sql.Blob, null) });
        try testing.expectError(error.Constraint, tx.exec(insert, .{ @as(i64, 1), "duplicate", @as(?sql.Blob, null) }));
    }
    const rows = try db.query(Row, select, .{}, a);
    try testing.expectEqual(@as(usize, 3), rows.len);
    try testing.expectEqualStrings("工作台", rows[0].label);
    try testing.expectEqualSlices(u8, &bytes, rows[0].payload.?.bytes);
    try testing.expectEqualStrings("", rows[1].payload.?.bytes);
    try testing.expect(rows[2].payload == null);
    try testing.expect((try db.queryOne(Row, "SELECT id, label, payload FROM portico_source_contract WHERE id = ?", .{@as(i64, 4)}, a)) == null);
    const page = try db.page(Row, select, .{}, .{ .page = 2, .page_size = 2 }, a);
    try testing.expectEqual(@as(usize, 3), page.total);
    try testing.expectEqual(@as(usize, 1), page.records.len);
    try testing.expectEqual(@as(i64, 3), page.records[0].id);
}

test "runtime source: SQLite contract" {
    var db = try sql.DataSource.init(testing.allocator, testing.io, Logger.init(testing.io, .err), .{ .sqlite = .{ .path = ":memory:" } });
    defer db.deinit();
    try checkContract(&db, "CREATE TABLE portico_source_contract (id INTEGER PRIMARY KEY, label TEXT NOT NULL, payload BLOB) STRICT");
}

test "runtime source: real MySQL contract" {
    const port = options.mysql_port orelse return error.SkipZigTest;
    const ca = options.mysql_ca;
    const logger = Logger.init(testing.io, .err);
    var config: sql.DataSource.Config = .{ .mysql = .{
        .host = "localhost",
        .port = port,
        .username = "portico_test",
        .password = "portico-disposable-contract-test",
        .database = "portico_contract",
        .pool_size = 1,
        .tls = ca != null,
        .tls_ca = ca,
    } };
    var db = try sql.DataSource.init(testing.allocator, testing.io, logger, config);
    defer db.deinit();
    try checkContract(&db, mysql_setup);
    if (ca != null) {
        config.mysql.host = "127.0.0.1";
        try testing.expectError(error.ConnectionError, sql.DataSource.init(testing.allocator, testing.io, logger, config));
        config.mysql.host = "localhost";
        config.mysql.tls_ca = null;
        try testing.expectError(error.ConnectionError, sql.DataSource.init(testing.allocator, testing.io, logger, config));
        config.mysql.tls_ca = ca;
    }
    config.mysql.password = "incorrect-test-password";
    try testing.expectError(error.ConnectionError, sql.DataSource.init(testing.allocator, testing.io, logger, config));
    config.mysql.password = "";
    try testing.expectError(error.InvalidConfiguration, sql.DataSource.init(testing.allocator, testing.io, logger, config));
}
