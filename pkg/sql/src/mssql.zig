//! SQL Server 后端：基于 ODBC，实现统一数据库接口。

const std = @import("std");
const root = @import("root.zig");
const core = @import("core");
const log_mod = @import("log");
const Logger = log_mod.Logger;

const Allocator = std.mem.Allocator;
const Io = std.Io;

// ── ODBC extern 声明 ─────────────────────────────────────────────────

const SQLHANDLE = ?*anyopaque;
const SQLHENV = SQLHANDLE;
const SQLHDBC = SQLHANDLE;
const SQLHSTMT = SQLHANDLE;
const SQLSMALLINT = i16;
const SQLUSMALLINT = u16;
const SQLINTEGER = i32;
const SQLUINTEGER = u32;
const SQLLEN = i64;
const SQLULEN = u64;
const SQLRETURN = SQLSMALLINT;
const SQLCHAR = u8;
const SQLPOINTER = ?*anyopaque;

const SQL_SUCCESS: SQLRETURN = 0;
const SQL_SUCCESS_WITH_INFO: SQLRETURN = 1;
const SQL_NO_DATA: SQLRETURN = 100;
const SQL_NULL_DATA: SQLLEN = -1;
const SQL_NTS: SQLLEN = -3;

const SQL_HANDLE_ENV: SQLSMALLINT = 1;
const SQL_HANDLE_DBC: SQLSMALLINT = 2;
const SQL_HANDLE_STMT: SQLSMALLINT = 3;

const SQL_ATTR_ODBC_VERSION: SQLINTEGER = 200;
const SQL_OV_3: SQLINTEGER = 3;
const SQL_ATTR_AUTOCOMMIT: SQLINTEGER = 102;
const SQL_AUTOCOMMIT_ON: SQLULEN = 1;
const SQL_AUTOCOMMIT_OFF: SQLULEN = 0;

const SQL_DRIVER_NOPROMPT: SQLUSMALLINT = 0;

const SQL_C_CHAR: SQLSMALLINT = 1;
const SQL_C_SLONG: SQLSMALLINT = -16;
const SQL_C_SBIGINT: SQLSMALLINT = -25;
const SQL_C_DOUBLE: SQLSMALLINT = 8;
const SQL_VARCHAR: SQLSMALLINT = 12;
const SQL_INTEGER: SQLSMALLINT = 4;
const SQL_BIGINT: SQLSMALLINT = -5;
const SQL_FLOAT: SQLSMALLINT = 6;

const SQL_PARAM_INPUT: SQLSMALLINT = 1;

const odbc = struct {
    extern "odbc32" fn SQLAllocHandle(HandleType: SQLSMALLINT, InputHandle: SQLHANDLE, OutputHandle: *SQLHANDLE) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLFreeHandle(HandleType: SQLSMALLINT, Handle: SQLHANDLE) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLSetEnvAttr(EnvironmentHandle: SQLHENV, Attribute: SQLINTEGER, Value: ?*anyopaque, StringLength: SQLINTEGER) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLSetConnectAttr(ConnectionHandle: SQLHDBC, Attribute: SQLINTEGER, Value: ?*anyopaque, StringLength: SQLINTEGER) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLDriverConnect(hdbc: SQLHDBC, hwnd: ?*anyopaque, szConnStrIn: [*]const SQLCHAR, cchConnStrIn: SQLSMALLINT, szConnStrOut: ?[*]SQLCHAR, cchConnStrOutMax: SQLSMALLINT, pcchConnStrOut: ?*SQLSMALLINT, fDriverCompletion: SQLUSMALLINT) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLDisconnect(ConnectionHandle: SQLHDBC) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLExecDirect(StatementHandle: SQLHSTMT, StatementText: [*]const SQLCHAR, TextLength: SQLINTEGER) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLFetch(StatementHandle: SQLHSTMT) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLGetData(StatementHandle: SQLHSTMT, Col_or_Param_Num: SQLUSMALLINT, TargetType: SQLSMALLINT, TargetValue: SQLPOINTER, BufferLength: SQLLEN, StrLen_or_Ind: *SQLLEN) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLRowCount(StatementHandle: SQLHSTMT, RowCount: *SQLLEN) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLBindParameter(hstmt: SQLHSTMT, ipar: SQLUSMALLINT, fParamType: SQLSMALLINT, fCType: SQLSMALLINT, fSqlType: SQLSMALLINT, cbColDef: SQLULEN, ibScale: SQLSMALLINT, rgbValue: SQLPOINTER, cbValueMax: SQLLEN, pcbValue: *SQLLEN) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLCloseCursor(StatementHandle: SQLHSTMT) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLEndTran(HandleType: SQLSMALLINT, Handle: SQLHANDLE, CompletionType: SQLSMALLINT) callconv(.c) SQLRETURN;
    extern "odbc32" fn SQLGetDiagRec(HandleType: SQLSMALLINT, Handle: SQLHANDLE, RecNumber: SQLSMALLINT, Sqlstate: [*]SQLCHAR, NativeError: *SQLINTEGER, MessageText: [*]SQLCHAR, BufferLength: SQLSMALLINT, TextLength: *SQLSMALLINT) callconv(.c) SQLRETURN;
};

/// 从 ODBC 句柄提取诊断信息并输出到 stderr。
fn logOdbcDiag(_: Logger, handle_type: SQLSMALLINT, handle: SQLHANDLE) void {
    var state: [6]u8 = undefined;
    var native: SQLINTEGER = 0;
    var msg: [1024]u8 = undefined;
    var msg_len: SQLSMALLINT = 0;
    var i: SQLSMALLINT = 1;
    while (i <= 5) : (i += 1) {
        const rc = odbc.SQLGetDiagRec(handle_type, handle, i, &state, &native, &msg, @intCast(msg.len), &msg_len);
        if (rc != SQL_SUCCESS and rc != SQL_SUCCESS_WITH_INFO) break;
        const len: usize = if (msg_len > 0) @min(@as(usize, @intCast(msg_len)), msg.len - 1) else 0;
        std.debug.print("[ODBC DIAG] state={s} native={d} msg={s}\n", .{ state[0..5], native, msg[0..len] });
    }
}

const SQL_COMMIT: SQLSMALLINT = 0;
const SQL_ROLLBACK: SQLSMALLINT = 1;

/// 从 SQL 字符串中去除**最外层**的 ORDER BY 子句（不区分大小写）。
/// 追踪括号深度，忽略子查询内部的 ORDER BY。
fn stripOrderBy(sql: []const u8) []const u8 {
    // 从末尾向前扫描，记录括号深度（depth > 0 表示在子查询内）
    var depth: usize = 0;
    var i: usize = sql.len;
    while (i > 0) {
        i -= 1;
        const c = sql[i];
        if (c == ')') {
            depth += 1;
        } else if (c == '(') {
            if (depth > 0) depth -= 1;
        }
        // 只在最外层（depth == 0）匹配 ORDER BY
        if (depth == 0 and i + 8 <= sql.len) {
            const chunk = sql[i .. i + 8];
            if (std.ascii.eqlIgnoreCase(chunk, "ORDER BY")) {
                if (i == 0 or sql[i - 1] == ' ' or sql[i - 1] == '\n' or sql[i - 1] == '\t') {
                    return std.mem.trimEnd(u8, sql[0..i], " \t\n\r");
                }
            }
        }
    }
    return sql;
}

fn isStringLike(comptime T: type) bool {
    if (T == []const u8) return false; // handled directly
    const info = @typeInfo(T);
    if (info == .pointer) {
        const child = @typeInfo(info.pointer.child);
        if (child == .array and child.array.child == u8) return true;
    }
    return false;
}

fn sqlOk(rc: SQLRETURN) bool {
    return rc == SQL_SUCCESS or rc == SQL_SUCCESS_WITH_INFO;
}

// ── 公开接口 ─────────────────────────────────────────────────────────

pub const Config = struct {
    /// ODBC 连接串。优先使用；若为空则从其他字段拼接。
    connection_string: []const u8 = "",
    host: []const u8 = "127.0.0.1",
    port: u16 = 1433,
    username: []const u8 = "",
    password: []const u8 = "",
    database: []const u8 = "",
    /// ODBC 驱动名，默认 SQL Server 自带。
    driver: []const u8 = "ODBC Driver 17 for SQL Server",
    /// 连接池大小。
    pool_size: u8 = 4,
};

pub const MsSqlDb = struct {
    const max_pool = 32;

    env: SQLHENV,
    /// 连接池：固定大小数组 + mutex + 空闲标记。
    conns: []SQLHDBC,
    free: []bool,
    pool_size: u8,
    mutex: Io.Mutex = .init,
    io: Io,
    allocator: Allocator,
    logger: Logger,

    pub const Error = root.SqlError;
    pub const backend = root.Backend.mssql;

    /// DI 容器自动调用。注入 Allocator、std.Io、Logger、Config。
    pub fn init(allocator: Allocator, io: Io, logger: Logger, cfg: Config) Error!MsSqlDb {
        const size = @max(cfg.pool_size, 1);
        if (size > max_pool) return error.InvalidConfiguration;

        // 分配 ODBC 环境
        var env: SQLHENV = null;
        if (!sqlOk(odbc.SQLAllocHandle(SQL_HANDLE_ENV, null, &env)))
            return error.ConnectionError;
        errdefer _ = odbc.SQLFreeHandle(SQL_HANDLE_ENV, env);
        _ = odbc.SQLSetEnvAttr(env, SQL_ATTR_ODBC_VERSION, @ptrFromInt(@as(usize, @intCast(SQL_OV_3))), 0);

        // 构建连接串
        const conn_str = if (cfg.connection_string.len > 0)
            cfg.connection_string
        else blk: {
            const s = std.fmt.allocPrint(
                allocator,
                "Driver={{{s}}};Server={s},{d};Database={s};Uid={s};Pwd={s};",
                .{ cfg.driver, cfg.host, cfg.port, cfg.database, cfg.username, cfg.password },
            ) catch return error.OutOfMemory;
            break :blk s;
        };
        defer if (cfg.connection_string.len == 0) allocator.free(conn_str);

        // 创建连接池
        const conns = allocator.alloc(SQLHDBC, size) catch return error.OutOfMemory;
        errdefer allocator.free(conns);
        const free_flags = allocator.alloc(bool, size) catch return error.OutOfMemory;
        errdefer allocator.free(free_flags);

        var created: u8 = 0;
        errdefer for (conns[0..created]) |c| {
            _ = odbc.SQLDisconnect(c);
            _ = odbc.SQLFreeHandle(SQL_HANDLE_DBC, c);
        };

        for (0..size) |idx| {
            var dbc: SQLHDBC = null;
            if (!sqlOk(odbc.SQLAllocHandle(SQL_HANDLE_DBC, env, &dbc)))
                return error.ConnectionError;

            const rc = odbc.SQLDriverConnect(dbc, null, conn_str.ptr, @intCast(conn_str.len), null, 0, null, SQL_DRIVER_NOPROMPT);
            if (!sqlOk(rc)) {
                logOdbcDiag(logger, SQL_HANDLE_DBC, dbc);
                _ = odbc.SQLFreeHandle(SQL_HANDLE_DBC, dbc);
                return error.ConnectionError;
            }
            conns[idx] = dbc;
            free_flags[idx] = true;
            created += 1;
        }

        return .{ .env = env, .conns = conns, .free = free_flags, .pool_size = size, .io = io, .allocator = allocator, .logger = logger };
    }

    pub fn deinit(self: *MsSqlDb) void {
        for (self.conns) |c| {
            _ = odbc.SQLDisconnect(c);
            _ = odbc.SQLFreeHandle(SQL_HANDLE_DBC, c);
        }
        _ = odbc.SQLFreeHandle(SQL_HANDLE_ENV, self.env);
        self.allocator.free(self.conns);
        self.allocator.free(self.free);
    }

    /// 从池中获取一个空闲连接。
    fn acquireConn(self: *MsSqlDb) Error!SQLHDBC {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        for (self.free, 0..) |*f, i| {
            if (f.*) {
                f.* = false;
                return self.conns[i];
            }
        }
        return error.PoolExhausted;
    }

    /// 归还连接到池。
    fn releaseConn(self: *MsSqlDb, dbc: SQLHDBC) void {
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        for (self.conns, 0..) |c, i| {
            if (c == dbc) {
                self.free[i] = true;
                return;
            }
        }
    }

    // ── 查询 API ──────────────────────────────────────────────────────

    /// 查询多行，映射为 `[]T`。
    pub fn query(self: *MsSqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
        const dbc = try self.acquireConn();
        defer self.releaseConn(dbc);
        return self.queryWith(dbc, T, sql, params, arena);
    }

    fn queryWith(self: *MsSqlDb, dbc: SQLHDBC, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = arena.dupeSentinel(u8, sql, 0) catch return error.OutOfMemory;

        var stmt: SQLHSTMT = null;
        if (!sqlOk(odbc.SQLAllocHandle(SQL_HANDLE_STMT, dbc, &stmt)))
            return error.ServerError;
        defer _ = odbc.SQLFreeHandle(SQL_HANDLE_STMT, stmt);

        var storage: ParamStorage(@TypeOf(params)) = .{};
        bindAllParams(stmt, params, &storage) catch return error.ServerError;

        if (!sqlOk(odbc.SQLExecDirect(stmt, sql_z.ptr, @intCast(sql_z.len)))) {
            logOdbcDiag(self.logger, SQL_HANDLE_STMT, stmt);
            return error.ServerError;
        }

        var list: std.ArrayListUnmanaged(T) = .empty;
        while (true) {
            const fetch_rc = odbc.SQLFetch(stmt);
            if (fetch_rc == SQL_NO_DATA) break;
            if (!sqlOk(fetch_rc)) return error.ServerError;
            const row = readRow(T, stmt, arena) catch return error.ServerError;
            list.append(arena, row) catch return error.OutOfMemory;
        }
        self.logElapsed("sql.db.query", start);
        return list.items;
    }

    /// 查询单行。
    pub fn queryOne(self: *MsSqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
        const dbc = try self.acquireConn();
        defer self.releaseConn(dbc);
        return self.queryOneWith(dbc, T, sql, params, arena);
    }

    fn queryOneWith(self: *MsSqlDb, dbc: SQLHDBC, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = arena.dupeSentinel(u8, sql, 0) catch return error.OutOfMemory;

        var stmt: SQLHSTMT = null;
        if (!sqlOk(odbc.SQLAllocHandle(SQL_HANDLE_STMT, dbc, &stmt)))
            return error.ServerError;
        defer _ = odbc.SQLFreeHandle(SQL_HANDLE_STMT, stmt);

        var storage: ParamStorage(@TypeOf(params)) = .{};
        bindAllParams(stmt, params, &storage) catch return error.ServerError;

        if (!sqlOk(odbc.SQLExecDirect(stmt, sql_z.ptr, @intCast(sql_z.len)))) {
            logOdbcDiag(self.logger, SQL_HANDLE_STMT, stmt);
            return error.ServerError;
        }

        const fetch_rc = odbc.SQLFetch(stmt);
        if (fetch_rc == SQL_NO_DATA) {
            self.logElapsed("sql.db.query_one", start);
            return null;
        }
        if (!sqlOk(fetch_rc)) return error.ServerError;
        const result = readRow(T, stmt, arena) catch return error.ServerError;
        self.logElapsed("sql.db.query_one", start);
        return result;
    }

    /// 执行写操作（INSERT / UPDATE / DELETE）。
    pub fn exec(self: *MsSqlDb, sql: []const u8, params: anytype) Error!root.ExecResult {
        const dbc = try self.acquireConn();
        defer self.releaseConn(dbc);
        return self.execWith(dbc, sql, params);
    }

    fn execWith(self: *MsSqlDb, dbc: SQLHDBC, sql: []const u8, params: anytype) Error!root.ExecResult {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        const sql_z = self.allocator.dupeSentinel(u8, sql, 0) catch return error.OutOfMemory;
        defer self.allocator.free(sql_z);

        var stmt: SQLHSTMT = null;
        const alloc_rc = odbc.SQLAllocHandle(SQL_HANDLE_STMT, dbc, &stmt);
        if (!sqlOk(alloc_rc)) {
            logOdbcDiag(self.logger, SQL_HANDLE_DBC, dbc);
            return error.ServerError;
        }
        defer _ = odbc.SQLFreeHandle(SQL_HANDLE_STMT, stmt);

        var storage: ParamStorage(@TypeOf(params)) = .{};
        bindAllParams(stmt, params, &storage) catch return error.ServerError;

        const exec_rc = odbc.SQLExecDirect(stmt, sql_z.ptr, @intCast(sql_z.len));
        if (!sqlOk(exec_rc) and exec_rc != SQL_NO_DATA) {
            logOdbcDiag(self.logger, SQL_HANDLE_STMT, stmt);
            return error.ServerError;
        }

        var row_count: SQLLEN = 0;
        _ = odbc.SQLRowCount(stmt, &row_count);

        // 获取 @@IDENTITY（INSERT 后的自增 ID）
        var last_id: u64 = 0;
        {
            // 关闭当前语句的游标，然后在同一语句上执行 @@IDENTITY
            _ = odbc.SQLCloseCursor(stmt);
            const id_sql = "SELECT @@IDENTITY";
            const id_rc = odbc.SQLExecDirect(stmt, id_sql.ptr, @intCast(id_sql.len));
            if (sqlOk(id_rc)) {
                if (odbc.SQLFetch(stmt) == SQL_SUCCESS) {
                    // @@IDENTITY 返回 numeric，用字符串读取再解析
                    var buf: [64]u8 = undefined;
                    var ind: SQLLEN = 0;
                    if (sqlOk(odbc.SQLGetData(stmt, 1, SQL_C_CHAR, @ptrCast(&buf), buf.len, &ind))) {
                        if (ind != SQL_NULL_DATA and ind > 0) {
                            const len: usize = @intCast(ind);
                            // 去掉可能的小数点（如 "5.0000" → "5"）
                            const str = buf[0..len];
                            const dot = std.mem.indexOf(u8, str, ".");
                            const int_str = if (dot) |d| str[0..d] else str;
                            last_id = std.fmt.parseInt(u64, int_str, 10) catch 0;
                        }
                    }
                }
            }
        }

        self.logElapsed("sql.db.exec", start);
        return .{ .affected_rows = @intCast(@max(row_count, 0)), .last_insert_id = last_id };
    }

    /// 分页查询。COUNT 去除 ORDER BY 避免子查询限制；分页用 OFFSET FETCH。
    pub fn page(
        self: *MsSqlDb,
        comptime T: type,
        sql: []const u8,
        params: anytype,
        pq: core.PageQuery,
        arena: Allocator,
    ) Error!core.PageResult(T) {
        const start = Io.Clock.Timestamp.now(self.io, .awake);

        // COUNT 查询：去除 ORDER BY 子句以兼容 SQL Server 子查询限制
        const base_sql = stripOrderBy(sql);
        const count_sql = std.fmt.allocPrint(
            arena,
            "SELECT COUNT(*) AS cnt FROM ({s}) AS _t",
            .{base_sql},
        ) catch return error.OutOfMemory;
        const CountRow = struct { cnt: i64 };
        const count_row = try self.queryOne(CountRow, count_sql, params, arena);
        const total: usize = if (count_row) |r| @intCast(@max(r.cnt, 0)) else 0;

        // 分页数据查询（OFFSET FETCH 需要 ORDER BY）
        const offset = (pq.page -| 1) * pq.page_size;
        const has_order = blk: {
            var j: usize = sql.len;
            while (j > 8) {
                j -= 1;
                if (j + 8 <= sql.len and std.ascii.eqlIgnoreCase(sql[j .. j + 8], "ORDER BY"))
                    break :blk true;
            }
            break :blk false;
        };
        const order_suffix: []const u8 = if (has_order) "" else " ORDER BY (SELECT NULL)";
        const paged_sql = std.fmt.allocPrint(
            arena,
            "{s}{s} OFFSET {d} ROWS FETCH NEXT {d} ROWS ONLY",
            .{ sql, order_suffix, offset, pq.page_size },
        ) catch return error.OutOfMemory;

        const records = try self.query(T, paged_sql, params, arena);

        self.logElapsed("sql.db.page", start);
        return .{ .records = records, .total = total, .page = pq.page, .page_size = pq.page_size };
    }

    // ── 事务 ──────────────────────────────────────────────────────────

    pub const Tx = struct {
        db: *MsSqlDb,
        dbc: SQLHDBC,
        committed: bool = false,

        pub fn query(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
            return self.db.queryWith(self.dbc, T, sql, params, arena);
        }

        pub fn queryOne(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
            return self.db.queryOneWith(self.dbc, T, sql, params, arena);
        }

        pub fn exec(self: *Tx, sql: []const u8, params: anytype) Error!root.ExecResult {
            return self.db.execWith(self.dbc, sql, params);
        }

        pub fn commit(self: *Tx) Error!void {
            if (!sqlOk(odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_COMMIT))) {
                _ = odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_ROLLBACK);
                self.restoreAndRelease();
                return error.ServerError;
            }
            self.committed = true;
            self.restoreAndRelease();
        }

        pub fn deinit(self: *Tx) void {
            if (!self.committed) {
                _ = odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_ROLLBACK);
                self.restoreAndRelease();
            }
        }

        fn restoreAndRelease(self: *Tx) void {
            _ = odbc.SQLSetConnectAttr(self.dbc, SQL_ATTR_AUTOCOMMIT, @ptrFromInt(SQL_AUTOCOMMIT_ON), 0);
            self.db.releaseConn(self.dbc);
        }
    };

    /// 开始事务。从池中获取专用连接并关闭 autocommit。
    pub fn begin(self: *MsSqlDb) Error!Tx {
        const dbc = try self.acquireConn();
        if (!sqlOk(odbc.SQLSetConnectAttr(dbc, SQL_ATTR_AUTOCOMMIT, @ptrFromInt(SQL_AUTOCOMMIT_OFF), 0))) {
            self.releaseConn(dbc);
            return error.ServerError;
        }
        return .{ .db = self, .dbc = dbc };
    }

    // ── 内部 ──────────────────────────────────────────────────────────

    fn logElapsed(self: *const MsSqlDb, comptime event: []const u8, start: Io.Clock.Timestamp) void {
        self.logger.debug(event, .{
            .elapsed_us = start.durationTo(Io.Clock.Timestamp.now(self.io, .awake)).raw.toMicroseconds(),
        });
    }

    /// ODBC 参数绑定上下文。保存参数值的稳定存储，生命周期需覆盖到 SQLExecDirect 完成。
    fn ParamStorage(comptime Params: type) type {
        const info = @typeInfo(Params).@"struct";
        const n = info.field_names.len;
        return struct {
            int_bufs: [n]i64 = undefined,
            int_lens: [n]SQLLEN = undefined,
            float_bufs: [n]f64 = undefined,
            float_lens: [n]SQLLEN = undefined,
            str_lens: [n]SQLLEN = undefined,
        };
    }

    /// 绑定结构体/元组参数到 ODBC 语句。storage 须活到 SQLExecDirect 结束。
    fn bindAllParams(stmt: SQLHSTMT, params: anytype, storage: *ParamStorage(@TypeOf(params))) !void {
        const info = @typeInfo(@TypeOf(params)).@"struct";
        inline for (info.field_names, 0..) |name, i| {
            const idx: SQLUSMALLINT = @intCast(i + 1);
            const value = @field(params, name);
            try bindOne(stmt, idx, i, value, storage);
        }
    }

    fn bindOne(stmt: SQLHSTMT, idx: SQLUSMALLINT, comptime slot: usize, value: anytype, storage: anytype) !void {
        const T = @TypeOf(value);
        const type_info = @typeInfo(T);

        // 将字符串字面量（*const [N:0]u8）转换为切片
        if (comptime isStringLike(T)) {
            const slice: []const u8 = if (T == []const u8) value else value[0..value.len];
            return bindOne(stmt, idx, slot, slice, storage);
        }

        if (T == []const u8) {
            storage.str_lens[slot] = @intCast(value.len);
            const rc = odbc.SQLBindParameter(
                stmt,
                idx,
                SQL_PARAM_INPUT,
                SQL_C_CHAR,
                SQL_VARCHAR,
                @intCast(value.len),
                0,
                @ptrCast(@constCast(value.ptr)),
                @intCast(value.len),
                &storage.str_lens[slot],
            );
            if (!sqlOk(rc)) return error.ServerError;
        } else if (type_info == .int or type_info == .comptime_int) {
            storage.int_bufs[slot] = @intCast(value);
            storage.int_lens[slot] = @sizeOf(i64);
            const rc = odbc.SQLBindParameter(
                stmt,
                idx,
                SQL_PARAM_INPUT,
                SQL_C_SBIGINT,
                SQL_BIGINT,
                0,
                0,
                @ptrCast(&storage.int_bufs[slot]),
                0,
                &storage.int_lens[slot],
            );
            if (!sqlOk(rc)) return error.ServerError;
        } else if (type_info == .float or type_info == .comptime_float) {
            storage.float_bufs[slot] = @floatCast(value);
            storage.float_lens[slot] = @sizeOf(f64);
            const rc = odbc.SQLBindParameter(
                stmt,
                idx,
                SQL_PARAM_INPUT,
                SQL_C_DOUBLE,
                SQL_FLOAT,
                0,
                0,
                @ptrCast(&storage.float_bufs[slot]),
                0,
                &storage.float_lens[slot],
            );
            if (!sqlOk(rc)) return error.ServerError;
        } else if (type_info == .bool) {
            storage.int_bufs[slot] = if (value) 1 else 0;
            storage.int_lens[slot] = @sizeOf(i32);
            const rc = odbc.SQLBindParameter(
                stmt,
                idx,
                SQL_PARAM_INPUT,
                SQL_C_SLONG,
                SQL_INTEGER,
                0,
                0,
                @ptrCast(&storage.int_bufs[slot]),
                0,
                &storage.int_lens[slot],
            );
            if (!sqlOk(rc)) return error.ServerError;
        } else if (type_info == .optional) {
            if (value) |v| {
                try bindOne(stmt, idx, slot, v, storage);
            } else {
                // NULL 参数
                storage.int_lens[slot] = SQL_NULL_DATA;
                const rc = odbc.SQLBindParameter(
                    stmt,
                    idx,
                    SQL_PARAM_INPUT,
                    SQL_C_CHAR,
                    SQL_VARCHAR,
                    1,
                    0,
                    null,
                    0,
                    &storage.int_lens[slot],
                );
                if (!sqlOk(rc)) return error.ServerError;
            }
        } else if (T == root.Blob) {
            storage.str_lens[slot] = @intCast(value.bytes.len);
            const rc = odbc.SQLBindParameter(
                stmt,
                idx,
                SQL_PARAM_INPUT,
                SQL_C_CHAR,
                SQL_VARCHAR,
                @intCast(value.bytes.len),
                0,
                @ptrCast(@constCast(value.bytes.ptr)),
                @intCast(value.bytes.len),
                &storage.str_lens[slot],
            );
            if (!sqlOk(rc)) return error.ServerError;
        }
    }

    /// 从当前游标行读取一个结构体。
    fn readRow(comptime T: type, stmt: SQLHSTMT, arena: Allocator) !T {
        const info = @typeInfo(T).@"struct";
        var result: T = undefined;
        inline for (info.field_names, info.field_types, 0..) |name, field_type, i| {
            const col: SQLUSMALLINT = @intCast(i + 1);
            @field(result, name) = try readColumn(field_type, stmt, col, arena);
        }
        return result;
    }

    fn readColumn(comptime T: type, stmt: SQLHSTMT, col: SQLUSMALLINT, arena: Allocator) !T {
        const type_info = @typeInfo(T);

        if (T == []const u8) {
            // 读取文本列，处理截断（循环读取所有分片）
            var buf: [4096]u8 = undefined;
            var ind: SQLLEN = 0;
            var rc = odbc.SQLGetData(stmt, col, SQL_C_CHAR, &buf, buf.len, &ind);
            if (rc != SQL_SUCCESS and rc != SQL_SUCCESS_WITH_INFO and rc != SQL_NO_DATA)
                return error.ServerError;
            if (ind == SQL_NULL_DATA or rc == SQL_NO_DATA) return "";
            // ind < 0 除 SQL_NULL_DATA 外表示 SQL_NO_TOTAL（长度未知）
            const total_known = ind >= 0 and ind != SQL_NULL_DATA;
            const first_chunk: usize = @intCast(@min(if (total_known) ind else buf.len - 1, buf.len - 1));
            if (rc == SQL_SUCCESS and total_known) {
                // 一次读完
                const copy = arena.alloc(u8, first_chunk) catch return error.OutOfMemory;
                @memcpy(copy, buf[0..first_chunk]);
                return copy;
            }
            // 截断：先拷贝第一段，然后循环读后续段
            var parts = std.ArrayList(u8).init(arena);
            parts.appendSlice(buf[0..first_chunk]) catch return error.OutOfMemory;
            while (true) {
                rc = odbc.SQLGetData(stmt, col, SQL_C_CHAR, &buf, buf.len, &ind);
                if (rc == SQL_NO_DATA) break;
                if (!sqlOk(rc) and rc != SQL_SUCCESS_WITH_INFO) return error.ServerError;
                if (ind == SQL_NULL_DATA) break;
                const chunk: usize = @intCast(@min(if (ind >= 0) ind else buf.len - 1, buf.len - 1));
                parts.appendSlice(buf[0..chunk]) catch return error.OutOfMemory;
                if (rc == SQL_SUCCESS) break;
            }
            return parts.items;
        } else if (type_info == .int) {
            var val: i64 = 0;
            var ind: SQLLEN = 0;
            if (!sqlOk(odbc.SQLGetData(stmt, col, SQL_C_SBIGINT, @ptrCast(&val), @sizeOf(i64), &ind)))
                return error.ServerError;
            if (ind == SQL_NULL_DATA) return 0;
            return @intCast(val);
        } else if (type_info == .float) {
            var val: f64 = 0;
            var ind: SQLLEN = 0;
            if (!sqlOk(odbc.SQLGetData(stmt, col, SQL_C_DOUBLE, @ptrCast(&val), @sizeOf(f64), &ind)))
                return error.ServerError;
            if (ind == SQL_NULL_DATA) return 0;
            return @floatCast(val);
        } else if (type_info == .optional) {
            const child = type_info.optional.child;
            var ind: SQLLEN = 0;
            // peek null
            if (child == []const u8) {
                var tmp: [1]u8 = undefined;
                _ = odbc.SQLGetData(stmt, col, SQL_C_CHAR, &tmp, 0, &ind);
                if (ind == SQL_NULL_DATA) return null;
                return try readColumn(child, stmt, col, arena);
            } else {
                return try readColumn(child, stmt, col, arena);
            }
        } else {
            @compileError("unsupported column type: " ++ @typeName(T));
        }
    }
};
