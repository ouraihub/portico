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

    pub const Error = error{ ServerError, ConnectionError, OutOfMemory };
    pub const backend = root.Backend.sqlite;

    /// DI 容器自动调用。注入 Allocator、std.Io、Logger、Config。
    pub fn init(allocator: Allocator, io: Io, logger: Logger, cfg: Config) Error!SqliteDb {
        const path_z = allocator.dupeSentinel(u8, cfg.path, 0) catch return error.OutOfMemory;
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
            return error.ConnectionError;
        }
        const h = handle orelse return error.ConnectionError;
        _ = sqlite.sqlite3_busy_timeout(h, 3000);
        sqliteExec(h, "PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;") catch
            return error.ConnectionError;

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
        committed: bool = false,

        /// 事务内查询多行。
        pub fn query(
            self: *Tx,
            comptime T: type,
            sql: []const u8,
            params: anytype,
            arena: Allocator,
        ) Error![]T {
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
            return self.db.queryOneInner(T, sql, params, arena);
        }

        /// 事务内执行写操作。
        pub fn exec(
            self: *Tx,
            sql: []const u8,
            params: anytype,
        ) Error!root.ExecResult {
            return self.db.execInner(sql, params);
        }

        pub fn commit(self: *Tx) Error!void {
            sqliteExec(self.db.handle, "COMMIT") catch
                return error.ServerError;
            self.committed = true;
        }

        pub fn rollback(self: *Tx) void {
            sqliteExec(self.db.handle, "ROLLBACK") catch {};
        }

        /// 未提交时自动回滚，释放互斥锁。
        pub fn deinit(self: *Tx) void {
            if (!self.committed) self.rollback();
            self.db.mutex.unlock(self.db.io);
        }
    };

    /// 开启事务，获取互斥锁。
    pub fn begin(self: *SqliteDb) Error!Tx {
        self.mutex.lockUncancelable(self.io);
        sqliteExec(self.handle, "BEGIN IMMEDIATE") catch {
            self.mutex.unlock(self.io);
            return error.ServerError;
        };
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
        const stmt = sqlitePrepare(self.handle, sql_z) orelse
            return error.ServerError;
        defer _ = sqlite.sqlite3_finalize(stmt);
        sqliteBindAll(stmt, params) catch return error.ServerError;

        var list: std.ArrayList(T) = .empty;
        while (sqliteStep(stmt) catch return error.ServerError) {
            const row = readRow(T, stmt, arena) catch return error.ServerError;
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
        const stmt = sqlitePrepare(self.handle, sql_z) orelse
            return error.ServerError;
        defer _ = sqlite.sqlite3_finalize(stmt);
        sqliteBindAll(stmt, params) catch return error.ServerError;

        if (!(sqliteStep(stmt) catch return error.ServerError)) {
            self.logElapsed("sql.db.query_one", start);
            return null;
        }
        const result = readRow(T, stmt, arena) catch return error.ServerError;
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

        const stmt = sqlitePrepare(self.handle, sql_z) orelse
            return error.ServerError;
        defer _ = sqlite.sqlite3_finalize(stmt);
        sqliteBindAll(stmt, params) catch return error.ServerError;
        _ = sqliteStep(stmt) catch return error.ServerError;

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
            const cs = sqlitePrepare(self.handle, count_z) orelse
                return error.ServerError;
            defer _ = sqlite.sqlite3_finalize(cs);
            sqliteBindAll(cs, params) catch return error.ServerError;
            if (!(sqliteStep(cs) catch return error.ServerError))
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
        const records = self.queryInner(T, data_sql, params, arena) catch
            return error.ServerError;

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

    fn sqliteExec(handle: *sqlite.sqlite3, sql_z: [*:0]const u8) !void {
        if (sqlite.sqlite3_exec(handle, sql_z, null, null, null) !=
            sqlite.SQLITE_OK) return error.ServerError;
    }

    fn sqlitePrepare(
        handle: *sqlite.sqlite3,
        sql_z: [*:0]const u8,
    ) ?*sqlite.sqlite3_stmt {
        var stmt: ?*sqlite.sqlite3_stmt = null;
        if (sqlite.sqlite3_prepare_v2(handle, sql_z, -1, &stmt, null) !=
            sqlite.SQLITE_OK) return null;
        return stmt;
    }

    fn sqliteStep(stmt: *sqlite.sqlite3_stmt) !bool {
        const rc = sqlite.sqlite3_step(stmt);
        if (rc == sqlite.SQLITE_ROW) return true;
        if (rc == sqlite.SQLITE_DONE) return false;
        return error.ServerError;
    }

    fn sqliteBindAll(stmt: *sqlite.sqlite3_stmt, params: anytype) !void {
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
    ) !void {
        const T = @TypeOf(value);
        switch (@typeInfo(T)) {
            .optional => {
                if (value) |v|
                    try sqliteBindOne(stmt, idx, v)
                else {
                    if (sqlite.sqlite3_bind_null(stmt, idx) !=
                        sqlite.SQLITE_OK) return error.ServerError;
                }
            },
            .null => {
                if (sqlite.sqlite3_bind_null(stmt, idx) !=
                    sqlite.SQLITE_OK) return error.ServerError;
            },
            .bool => {
                if (sqlite.sqlite3_bind_int(
                    stmt,
                    idx,
                    @intFromBool(value),
                ) != sqlite.SQLITE_OK) return error.ServerError;
            },
            .int, .comptime_int => {
                if (sqlite.sqlite3_bind_int64(
                    stmt,
                    idx,
                    @intCast(value),
                ) != sqlite.SQLITE_OK) return error.ServerError;
            },
            else => {
                const str: []const u8 = value;
                if (sqlite.sqlite3_bind_text64(
                    stmt,
                    idx,
                    if (str.len == 0) "" else str.ptr,
                    str.len,
                    sqlite.SQLITE_TRANSIENT,
                    sqlite.SQLITE_UTF8,
                ) != sqlite.SQLITE_OK) return error.ServerError;
            },
        }
    }

    fn readRow(comptime T: type, stmt: *sqlite.sqlite3_stmt, arena: Allocator) !T {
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
    ) !T {
        const info = @typeInfo(T);
        if (info == .optional) {
            if (sqlite.sqlite3_column_type(stmt, col) == sqlite.SQLITE_NULL)
                return null;
            return try readColumn(info.optional.child, stmt, col, arena);
        }
        switch (info) {
            .bool => return sqlite.sqlite3_column_int(stmt, col) != 0,
            .int => return @intCast(sqlite.sqlite3_column_int64(stmt, col)),
            .float => {
                return @floatCast(sqlite.sqlite3_column_double(stmt, col));
            },
            else => {
                const ptr = sqlite.sqlite3_column_text(stmt, col);
                if (ptr == null)
                    return arena.dupe(u8, "") catch return error.OutOfMemory;
                const len: usize = @intCast(
                    sqlite.sqlite3_column_bytes(stmt, col),
                );
                return arena.dupe(u8, ptr[0..len]) catch
                    return error.OutOfMemory;
            },
        }
    }
};
