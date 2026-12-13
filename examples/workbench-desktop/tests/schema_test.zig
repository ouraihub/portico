//! Exercise schema migration against an isolated SQLite database.
const std = @import("std");
const sql = @import("sql");
const ensure = @import("schema").ensure;
const Count = struct { n: i64 };

test "SQLite initializes an empty store, preserves sessions on restart and refuses unknown stores" {
    const t = std.testing;
    const logger = @import("portico").log.Logger.init(t.io, .warn);
    var source = try sql.DataSource.init(t.allocator, t.io, logger, .{ .sqlite = .{ .path = ":memory:" } });
    defer source.deinit();
    var queries = std.heap.ArenaAllocator.init(t.allocator);
    defer queries.deinit();
    const arena = queries.allocator();
    _ = try source.exec("CREATE TABLE unrelated (value TEXT)", .{});
    _ = try source.exec("INSERT INTO unrelated VALUES ('keep')", .{});
    try t.expectError(error.UnsupportedSchema, ensure(&source, t.allocator));
    const unrelated = try source.queryOne(Count, "SELECT COUNT(*) FROM unrelated WHERE value='keep'", .{}, arena);
    try t.expectEqual(@as(i64, 1), unrelated.?.n);
    _ = try source.exec("DROP TABLE unrelated", .{});
    try ensure(&source, t.allocator);
    _ = try source.exec("INSERT INTO users(id,email,name,password_hash) VALUES ('1','a','Alice','hash')", .{});
    _ = try source.exec("INSERT INTO sessions VALUES ('test-session','1',123)", .{});
    try ensure(&source, t.allocator);
    const sessions = try source.queryOne(Count, "SELECT COUNT(*) FROM sessions WHERE token_hash='test-session'", .{}, arena);
    try t.expectEqual(@as(i64, 1), sessions.?.n);
    _ = try source.exec("PRAGMA user_version=3", .{});
    try t.expectError(error.UnsupportedSchema, ensure(&source, t.allocator));
    const version = try source.queryOne(Count, "PRAGMA user_version", .{}, arena);
    try t.expectEqual(@as(i64, 3), version.?.n);
}
