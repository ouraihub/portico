//! Initialize a dedicated empty store; never rewrite a pre-existing schema.
const std = @import("std");
const sql = @import("sql");

const version = 1;
const version_text = std.fmt.comptimePrint("{d}", .{version});
const sqlite_ddl = @embedFile("accounts.sql") ++ @embedFile("tasks.sql") ++ @embedFile("records.sql");
const mysql_ddl = @embedFile("mysql.sql") ++ "\nINSERT INTO workbench_schema (id, version) VALUES (1, " ++ version_text ++ ");";
const Count = struct { n: i64 };

pub fn ensure(source: *sql.DataSource, allocator: std.mem.Allocator) !void {
    var arena = std.heap.ArenaAllocator.init(allocator);
    defer arena.deinit();
    switch (source.*) {
        .sqlite => {
            var tx = try source.begin();
            defer tx.deinit();
            try ensureSqlite(&tx, arena.allocator());
            try tx.commit();
        },
        .mysql => try ensureMysql(source, arena.allocator()),
    }
}

fn ensureSqlite(tx: *sql.DataSource.Tx, arena: std.mem.Allocator) !void {
    const current = (try tx.queryOne(Count, "PRAGMA user_version", .{}, arena)) orelse return error.UnsupportedSchema;
    const objects = (try tx.queryOne(Count, "SELECT COUNT(*) FROM sqlite_schema WHERE name NOT GLOB 'sqlite_*'", .{}, arena)).?.n;
    if (current.n != version and (current.n != 0 or objects != 0)) return error.UnsupportedSchema;
    var statements = std.mem.tokenizeScalar(u8, sqlite_ddl, ';');
    var expected: i64 = 0;
    while (statements.next()) |raw| {
        const stmt = std.mem.trim(u8, raw, " \t\r\n");
        if (stmt.len == 0) continue;
        if (current.n == 0) {
            _ = try tx.exec(stmt, .{});
        } else {
            const matching = (try tx.queryOne(Count, "SELECT COUNT(*) FROM sqlite_schema WHERE replace(sql, char(13), '') = replace(?, char(13), '')", .{stmt}, arena)).?.n;
            if (matching != 1) return error.UnsupportedSchema;
            expected += 1;
        }
    }
    if (current.n != 0 and objects != expected) return error.UnsupportedSchema;
    if (current.n == 0) _ = try tx.exec("PRAGMA user_version=" ++ version_text, .{});
}

fn ensureMysql(source: *sql.DataSource, arena: std.mem.Allocator) !void {
    const tables = (try source.queryOne(Count, "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE()", .{}, arena)).?.n;
    if (tables == 0) {
        const others = (try source.queryOne(Count, "SELECT (SELECT COUNT(*) FROM information_schema.routines WHERE routine_schema=DATABASE()) + " ++
            "(SELECT COUNT(*) FROM information_schema.events WHERE event_schema=DATABASE())", .{}, arena)).?.n;
        if (others != 0) return error.UnsupportedSchema;
        const session = (try source.queryOne(Count, "SELECT CAST(@@foreign_key_checks AS SIGNED)", .{}, arena)).?.n;
        if (session != 1) return error.UnsupportedSchema;
        // MySQL DDL commits implicitly. Plain CREATE protects pre-existing tables;
        // a partial setup is refused on restart rather than silently repaired.
        var ddl = std.mem.tokenizeScalar(u8, mysql_ddl, ';');
        while (ddl.next()) |raw| {
            const statement = std.mem.trim(u8, raw, " \t\r\n");
            if (statement.len != 0) _ = try source.exec(statement, .{});
        }
    } else if (tables != mysql_tables.len) return error.UnsupportedSchema;
    try validateMysql(source, arena);
}

// Check shape and ownership before using an existing database.
const mysql_tables = .{
    .{ "users", "id,email,name,password_hash", 3 },
    .{ "sessions", "token_hash,user_id,expires_at", 2 },
    .{ "projects", "id,user_id,name,detail,due_date", 3 },
    .{ "tasks", "id,user_id,project_id,title,status,priority,urgent,due_date,due_time,description,tags,subtasks,created_on,completed_on,status_before_completion,reminder_minutes,reminder_version,reminder_acknowledged,revision", 11 },
    .{ "appointments", "id,user_id,date,time,end_time,title,location,scope", 2 },
    .{ "entries", "id,user_id,kind,title,detail,date,category,completed,shared,file_name,attachment", 3 },
    .{ "messages", "id,user_id,author,text,at,liked", 2 },
    .{ "settings", "user_id,name,compact,notify_tasks,notify_messages,notify_email,start_in_calendar", 2 },
    .{ "workbench_schema", "id,version", 2 },
    .{ "disabled_users", "user_id", 2 },
};

fn validateMysql(tx: *sql.DataSource, arena: std.mem.Allocator) !void {
    const table_count = (try tx.queryOne(Count, "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE()", .{}, arena)).?.n;
    if (table_count != mysql_tables.len) return error.UnsupportedSchema;
    const shape = try tx.query(struct { name: []const u8, column_list: []const u8, constraint_count: i64 },
        \\SELECT t.table_name AS name,
        \\  (SELECT GROUP_CONCAT(c.column_name ORDER BY c.ordinal_position SEPARATOR ',')
        \\   FROM information_schema.columns c WHERE c.table_schema=t.table_schema AND c.table_name=t.table_name) AS column_list,
        \\  (SELECT COUNT(*) FROM information_schema.table_constraints k
        \\   WHERE k.table_schema=t.table_schema AND k.table_name=t.table_name AND k.enforced='YES') AS constraint_count
        \\FROM information_schema.tables t WHERE t.table_schema=DATABASE()
        \\  AND t.engine='InnoDB' AND t.table_collation='utf8mb4_bin'
    , .{}, arena);
    if (shape.len != mysql_tables.len) return error.UnsupportedSchema;
    inline for (mysql_tables) |table| {
        for (shape) |row| {
            if (std.mem.eql(u8, row.name, table[0]) and std.mem.eql(u8, row.column_list, table[1]) and row.constraint_count == table[2]) break;
        } else return error.UnsupportedSchema;
    }
    const critical = (try tx.queryOne(Count,
        \\SELECT COUNT(*) FROM information_schema.columns WHERE table_schema=DATABASE() AND (
        \\    (table_name='users' AND column_name='name' AND column_type='varbinary(160)' AND is_nullable='NO') OR
        \\    (table_name='entries' AND column_name='attachment' AND data_type='mediumblob') OR
        \\    (table_name='disabled_users' AND column_name='user_id' AND column_type='varbinary(128)'
        \\      AND is_nullable='NO' AND column_key='PRI' AND column_default IS NULL AND extra='') OR
        \\    (table_name='tasks' AND column_name IN ('status','priority','status_before_completion')
        \\      AND column_type='varbinary(16)' AND is_nullable=IF(column_name='status_before_completion','YES','NO')) OR
        \\    (table_name='tasks' AND column_name='revision' AND data_type='bigint'
        \\      AND column_type NOT LIKE '%unsigned%' AND column_default='1' AND is_nullable='NO'))
    , .{}, arena)).?.n;
    if (critical != 7) return error.UnsupportedSchema;
    const disabled_fk = (try tx.queryOne(Count,
        \\SELECT COUNT(*) FROM information_schema.key_column_usage k
        \\JOIN information_schema.referential_constraints r USING (constraint_schema, constraint_name, table_name)
        \\WHERE k.table_schema=DATABASE() AND k.table_name='disabled_users' AND k.column_name='user_id'
        \\  AND k.referenced_table_schema=DATABASE() AND k.referenced_table_name='users'
        \\  AND k.referenced_column_name='id' AND r.delete_rule='CASCADE' AND r.update_rule IN ('NO ACTION','RESTRICT')
    , .{}, arena)).?.n;
    if (disabled_fk != 1) return error.UnsupportedSchema;
    const unique_name = (try tx.queryOne(Count,
        \\SELECT COUNT(*) FROM (
        \\  SELECT index_name FROM information_schema.statistics
        \\  WHERE table_schema=DATABASE() AND table_name='users' AND non_unique=0
        \\  GROUP BY index_name
        \\  HAVING COUNT(*)=1 AND MAX(column_name)='name' AND MAX(sub_part) IS NULL
        \\) AS name_indexes
    , .{}, arena)).?.n;
    if (unique_name != 1) return error.UnsupportedSchema;
    const marker = (try tx.queryOne(struct { version: i64, n: i64 }, "SELECT version,(SELECT COUNT(*) FROM workbench_schema) AS n FROM workbench_schema WHERE id=1", .{}, arena)) orelse return error.UnsupportedSchema;
    if (marker.version != version or marker.n != 1) return error.UnsupportedSchema;
}

test "SQLite initializes an empty store, preserves sessions on restart and refuses unknown stores" {
    const t = std.testing;
    const logger = @import("portico").log.Logger.init(t.io, .warn);
    var source = try sql.DataSource.init(t.allocator, t.io, logger, .{ .sqlite = .{ .path = ":memory:" } });
    defer source.deinit();
    _ = try source.exec("CREATE TABLE unrelated (value TEXT)", .{});
    _ = try source.exec("INSERT INTO unrelated VALUES ('keep')", .{});
    try t.expectError(error.UnsupportedSchema, ensure(&source, t.allocator));
    try t.expectEqual(@as(i64, 1), (try source.queryOne(Count, "SELECT COUNT(*) FROM unrelated WHERE value='keep'", .{}, t.allocator)).?.n);
    _ = try source.exec("DROP TABLE unrelated", .{});
    try ensure(&source, t.allocator);
    _ = try source.exec("INSERT INTO users(id,email,name,password_hash) VALUES ('1','a','Alice','hash')", .{});
    _ = try source.exec("INSERT INTO sessions VALUES ('test-session','1',123)", .{});
    try ensure(&source, t.allocator);
    try t.expectEqual(@as(i64, 1), (try source.queryOne(Count, "SELECT COUNT(*) FROM sessions WHERE token_hash='test-session'", .{}, t.allocator)).?.n);
    _ = try source.exec("PRAGMA user_version=3", .{});
    try t.expectError(error.UnsupportedSchema, ensure(&source, t.allocator));
    try t.expectEqual(@as(i64, 3), (try source.queryOne(Count, "PRAGMA user_version", .{}, t.allocator)).?.n);
}
