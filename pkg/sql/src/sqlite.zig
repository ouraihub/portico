//! SQLite 后端：基于 sqlite3 C API（translateC），实现统一数据库接口。
//!
//! SQLite 是单连接嵌入式数据库，无连接池。并发通过互斥锁串行化。
//! 事务持锁期间内部方法跳过加锁，外部调用自动加锁。

const std = @import("std");
const sqlite = @import("sqlite3");
const root = @import("root.zig");
const core = @import("core");
const log_mod = @import("log");
const Logger = log_mod.Logger;

const Allocator = std.mem.Allocator;
const Io = std.Io;

pub const Config = struct {
    path: []const u8 = "app.db",
};

pub const SqliteDb = struct {
    handle: *sqlite.sqlite3,
    io: Io,
    allocator: Allocator,
    logger: Logger,
    mutex: Io.Mutex = .init,

    pub const Error = root.SqlError;
    pub const backend = root.Backend.sqlite;

    /// DI 容器自动调用。注入 Allocator、std.Io、Logger、Config。
    pub fn init(allocator: Allocator, io: Io, logger: Logger, cfg: Config) Error!SqliteDb {
        if (cfg.path.len == 0 or std.mem.indexOfScalar(u8, cfg.path, 0) != null)
            return error.InvalidConfiguration;
        const path_z = try allocator.dupeSentinel(u8, cfg.path, 0);
        defer allocator.free(path_z);

        var handle: ?*sqlite.sqlite3 = null;
        const rc = sqlite.sqlite3_open_v2(
            path_z.ptr,
            &handle,
            sqlite.SQLITE_OPEN_READWRITE | sqlite.SQLITE_OPEN_CREATE |
                sqlite.SQLITE_OPEN_FULLMUTEX,
            null,
        );
        if (rc != sqlite.SQLITE_OK) {
            if (handle) |h| _ = sqlite.sqlite3_close(h);
            return connectionError(sqliteError(rc));
        }
        const h = handle orelse return error.ConnectionError;
        errdefer _ = sqlite.sqlite3_close(h);
        checkSqlite(sqlite.sqlite3_busy_timeout(h, 3000)) catch |err|
            return connectionError(err);
        sqliteExec(h, "PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;") catch |err|
            return connectionError(err);

        return .{ .handle = h, .io = io, .allocator = allocator, .logger = logger };
    }

    pub fn deinit(self: *SqliteDb) void {
        _ = sqlite.sqlite3_close(self.handle);
    }

    // ── 公开查询 API（自动加锁）──────────────────────────────────────

    /// 查询多行，按列顺序映射到结构体字段。字符串深拷贝到 arena。
    pub fn query(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        arena: Allocator,
    ) Error![]T {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        return self.queryInner(T, sql, params, arena);
    }

    /// 查询单行。无结果返回 null。
    pub fn queryOne(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        arena: Allocator,
    ) Error!?T {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        return self.queryOneInner(T, sql, params, arena);
    }

    /// 执行写操作（INSERT / UPDATE / DELETE）。
    pub fn exec(
        self: *SqliteDb,
        sql: []const u8,
        params: anytype,
    ) Error!root.ExecResult {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        return self.execInner(sql, params);
    }

    /// 分页查询。自动生成 COUNT 和 LIMIT/OFFSET。
    pub fn page(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        pq: core.PageQuery,
        arena: Allocator,
    ) Error!core.PageResult(T) {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        return self.pageInner(T, sql, params, pq, arena);
    }

    // ── 事务 ──────────────────────────────────────────────────────────

    /// 事务句柄。持锁期间独占数据库连接。
    /// 用 `errdefer tx.deinit()` 保证异常时自动回滚。
    pub const Tx = struct {
        db: *SqliteDb,
        finished: bool = false,

        /// 事务内查询多行。
        pub fn query(
            self: *Tx,
            comptime T: type,
            sql: []const u8,
            params: anytype,
            arena: Allocator,
        ) Error![]T {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.queryInner(T, sql, params, arena);
        }

        /// 事务内查询单行。
        pub fn queryOne(
            self: *Tx,
            comptime T: type,
            sql: []const u8,
            params: anytype,
            arena: Allocator,
        ) Error!?T {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.queryOneInner(T, sql, params, arena);
        }

        /// 事务内执行写操作。
        pub fn exec(
            self: *Tx,
            sql: []const u8,
            params: anytype,
        ) Error!root.ExecResult {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.execInner(sql, params);
        }

        pub fn commit(self: *Tx) Error!void {
            if (self.finished) return error.InvalidConfiguration;
            try sqliteExec(self.db.handle, "COMMIT");
            self.finished = true;
        }

        /// 显式回滚。
        pub fn rollback(self: *Tx) Error!void {
            if (self.finished) return error.InvalidConfiguration;
            if (sqlite.sqlite3_get_autocommit(self.db.handle) == 0)
                sqliteExec(self.db.handle, "ROLLBACK") catch {};
            self.finished = true;
        }

        /// 未提交/回滚时自动回滚，释放互斥锁。
        pub fn deinit(self: *Tx) void {
            if (!self.finished) {
                if (sqlite.sqlite3_get_autocommit(self.db.handle) == 0)
                    sqliteExec(self.db.handle, "ROLLBACK") catch {};
            }
            self.db.mutex.unlock(self.db.io);
        }
    };

    /// 开启事务，获取互斥锁。
    pub fn begin(self: *SqliteDb) Error!Tx {
        self.mutex.lockUncancelable(self.io);
        errdefer self.mutex.unlock(self.io);
        try sqliteExec(self.handle, "BEGIN IMMEDIATE");
        return .{ .db = self };
    }

    // ── 内部实现（不加锁）────────────────────────────────────────────

    fn queryInner(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        arena: Allocator,
    ) Error![]T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = arena.dupeSentinel(u8, sql, 0) catch return error.OutOfMemory;
        const stmt = try sqlitePrepare(self.handle, sql_z);
        defer _ = sqlite.sqlite3_finalize(stmt);
        try sqliteBindAll(stmt, params);

        var list: std.ArrayList(T) = .empty;
        while (try sqliteStep(stmt)) {
            const row = try readRow(T, stmt, arena);
            list.append(arena, row) catch return error.OutOfMemory;
        }
        self.logElapsed("sql.db.query", start);
        return list.items;
    }

    fn queryOneInner(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        arena: Allocator,
    ) Error!?T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = arena.dupeSentinel(u8, sql, 0) catch return error.OutOfMemory;
        const stmt = try sqlitePrepare(self.handle, sql_z);
        const result: ?T = blk: {
            errdefer _ = sqlite.sqlite3_finalize(stmt);
            try sqliteBindAll(stmt, params);
            break :blk if (try sqliteStep(stmt)) try readRow(T, stmt, arena) else null;
        };
        try checkSqlite(sqlite.sqlite3_finalize(stmt));
        self.logElapsed("sql.db.query_one", start);
        return result;
    }

    fn execInner(
        self: *SqliteDb,
        sql: []const u8,
        params: anytype,
    ) Error!root.ExecResult {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = self.allocator.dupeSentinel(u8, sql, 0) catch
            return error.OutOfMemory;
        defer self.allocator.free(sql_z);

        const stmt = try sqlitePrepare(self.handle, sql_z);
        defer _ = sqlite.sqlite3_finalize(stmt);
        try sqliteBindAll(stmt, params);
        while (try sqliteStep(stmt)) {}

        const exec_result: root.ExecResult = .{
            .affected_rows = @intCast(
                @max(sqlite.sqlite3_changes64(self.handle), 0),
            ),
            .last_insert_id = @intCast(
                @max(sqlite.sqlite3_last_insert_rowid(self.handle), 0),
            ),
        };
        self.logElapsed("sql.db.exec", start);
        return exec_result;
    }

    fn pageInner(
        self: *SqliteDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        pq: core.PageQuery,
        arena: Allocator,
    ) Error!core.PageResult(T) {
        const q = pq.normalized();

        // COUNT
        const count_sql = std.fmt.allocPrint(
            arena,
            "SELECT COUNT(*) FROM ({s})",
            .{sql},
        ) catch return error.OutOfMemory;
        const count_z = arena.dupeSentinel(u8, count_sql, 0) catch
            return error.OutOfMemory;
        const total: usize = blk: {
            const cs = try sqlitePrepare(self.handle, count_z);
            defer _ = sqlite.sqlite3_finalize(cs);
            try sqliteBindAll(cs, params);
            if (!try sqliteStep(cs))
                break :blk 0;
            const v = sqlite.sqlite3_column_int64(cs, 0);
            break :blk @intCast(@max(v, 0));
        };

        if (total == 0) {
            const empty = arena.alloc(T, 0) catch return error.OutOfMemory;
            return .{
                .records = empty,
                .total = 0,
                .page = q.page,
                .page_size = q.page_size,
            };
        }

        // 数据页
        const data_sql = std.fmt.allocPrint(
            arena,
            "{s} LIMIT {d} OFFSET {d}",
            .{ sql, q.page_size, q.offset() },
        ) catch return error.OutOfMemory;
        const records = try self.queryInner(T, data_sql, params, arena);

        return .{
            .records = records,
            .total = total,
            .page = q.page,
            .page_size = q.page_size,
        };
    }

    // ── 底层 SQLite 操作 ─────────────────────────────────────────────

    fn logElapsed(self: *const SqliteDb, comptime event: []const u8, start: Io.Clock.Timestamp) void {
        self.logger.debug(event, .{
            .elapsed_us = start.durationTo(Io.Clock.Timestamp.now(self.io, .awake)).raw.toMicroseconds(),
        });
    }

    fn sqliteError(rc: c_int) Error {
        // The low byte is the primary result code even for extended results.
        return switch (rc & 0xff) {
            sqlite.SQLITE_CONSTRAINT => error.Constraint,
            sqlite.SQLITE_BUSY, sqlite.SQLITE_LOCKED => error.Busy,
            sqlite.SQLITE_NOMEM => error.OutOfMemory,
            else => error.ServerError,
        };
    }

    fn connectionError(err: Error) Error {
        return if (err == error.ServerError) error.ConnectionError else err;
    }

    fn checkSqlite(rc: c_int) Error!void {
        if (rc != sqlite.SQLITE_OK) return sqliteError(rc);
    }

    fn sqliteExec(handle: *sqlite.sqlite3, sql_z: [*:0]const u8) Error!void {
        return checkSqlite(sqlite.sqlite3_exec(handle, sql_z, null, null, null));
    }

    fn sqlitePrepare(
        handle: *sqlite.sqlite3,
        sql_z: [*:0]const u8,
    ) Error!*sqlite.sqlite3_stmt {
        var stmt: ?*sqlite.sqlite3_stmt = null;
        try checkSqlite(sqlite.sqlite3_prepare_v2(handle, sql_z, -1, &stmt, null));
        return stmt orelse error.ServerError;
    }

    fn sqliteStep(stmt: *sqlite.sqlite3_stmt) Error!bool {
        const rc = sqlite.sqlite3_step(stmt);
        if (rc == sqlite.SQLITE_ROW) return true;
        if (rc == sqlite.SQLITE_DONE) return false;
        return sqliteError(rc);
    }

    fn sqliteBindAll(stmt: *sqlite.sqlite3_stmt, params: anytype) Error!void {
        const info = @typeInfo(@TypeOf(params)).@"struct";
        inline for (info.field_names, 0..) |name, i| {
            const idx: c_int = @intCast(i + 1);
            const value = @field(params, name);
            try sqliteBindOne(stmt, idx, value);
        }
    }

    fn sqliteBindOne(
        stmt: *sqlite.sqlite3_stmt,
        idx: c_int,
        value: anytype,
    ) Error!void {
        const T = @TypeOf(value);
        if (T == root.Blob) {
            const bytes = value.bytes;
            return checkSqlite(sqlite.sqlite3_bind_blob64(
                stmt,
                idx,
                if (bytes.len == 0) "" else bytes.ptr,
                bytes.len,
                sqlite.SQLITE_TRANSIENT,
            ));
        }
        return switch (@typeInfo(T)) {
            .optional => if (value) |v| sqliteBindOne(stmt, idx, v) else checkSqlite(sqlite.sqlite3_bind_null(stmt, idx)),
            .null => checkSqlite(sqlite.sqlite3_bind_null(stmt, idx)),
            .bool => checkSqlite(sqlite.sqlite3_bind_int(stmt, idx, @intFromBool(value))),
            .int, .comptime_int => checkSqlite(sqlite.sqlite3_bind_int64(stmt, idx, @intCast(value))),
            else => blk: {
                const str: []const u8 = value;
                break :blk checkSqlite(sqlite.sqlite3_bind_text64(
                    stmt,
                    idx,
                    if (str.len == 0) "" else str.ptr,
                    str.len,
                    sqlite.SQLITE_TRANSIENT,
                    sqlite.SQLITE_UTF8,
                ));
            },
        };
    }

    fn readRow(comptime T: type, stmt: *sqlite.sqlite3_stmt, arena: Allocator) Error!T {
        const info = @typeInfo(T).@"struct";
        var result: T = undefined;
        inline for (info.field_names, info.field_types, 0..) |name, field_type, i| {
            const col: c_int = @intCast(i);
            @field(result, name) = try readColumn(field_type, stmt, col, arena);
        }
        return result;
    }

    fn readColumn(
        comptime T: type,
        stmt: *sqlite.sqlite3_stmt,
        col: c_int,
        arena: Allocator,
    ) Error!T {
        const info = @typeInfo(T);
        if (info == .optional) {
            if (sqlite.sqlite3_column_type(stmt, col) == sqlite.SQLITE_NULL)
                return null;
            return try readColumn(info.optional.child, stmt, col, arena);
        }
        if (T == root.Blob) {
            const ptr: [*c]const u8 = if (sqlite.sqlite3_column_blob(stmt, col)) |data| @ptrCast(data) else null;
            return .{ .bytes = try copyColumnBytes(stmt, col, ptr, arena) };
        }
        switch (info) {
            .bool => return sqlite.sqlite3_column_int(stmt, col) != 0,
            .int => return @intCast(sqlite.sqlite3_column_int64(stmt, col)),
            .float => {
                return @floatCast(sqlite.sqlite3_column_double(stmt, col));
            },
            else => return copyColumnBytes(stmt, col, sqlite.sqlite3_column_text(stmt, col), arena),
        }
    }

    fn copyColumnBytes(stmt: *sqlite.sqlite3_stmt, col: c_int, ptr: [*c]const u8, arena: Allocator) Error![]const u8 {
        if (ptr == null) {
            // A zero-length BLOB can have a null data pointer; only the column type identifies SQL NULL.
            if (sqlite.sqlite3_errcode(sqlite.sqlite3_db_handle(stmt)) == sqlite.SQLITE_NOMEM)
                return error.OutOfMemory;
            return "";
        }
        const len: usize = @intCast(sqlite.sqlite3_column_bytes(stmt, col));
        return arena.dupe(u8, ptr[0..len]);
    }
};
