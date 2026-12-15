//! SQL Server 后端：基于 ODBC，实现统一数据库接口。
//! ODBC 类型/常量/外部函数在 mssql_odbc.zig 中声明。

const std = @import("std");
const root = @import("root.zig");
const core = @import("core");
const log_mod = @import("log");
const Logger = log_mod.Logger;
const oc = @import("mssql_odbc.zig");

const Allocator = std.mem.Allocator;
const Io = std.Io;

// 从 mssql_odbc 导入常用类型和函数
const odbc = oc.api;
const SQLHANDLE = oc.SQLHANDLE;
const SQLHENV = oc.SQLHENV;
const SQLHDBC = oc.SQLHDBC;
const SQLHSTMT = oc.SQLHSTMT;
const SQLSMALLINT = oc.SQLSMALLINT;
const SQLUSMALLINT = oc.SQLUSMALLINT;
const SQLINTEGER = oc.SQLINTEGER;
const SQLLEN = oc.SQLLEN;
const SQLULEN = oc.SQLULEN;
const SQLRETURN = oc.SQLRETURN;
const SQLPOINTER = oc.SQLPOINTER;

const sqlOk = oc.sqlOk;
const logOdbcDiag = oc.logDiag;

const SQL_SUCCESS = oc.SQL_SUCCESS;
const SQL_SUCCESS_WITH_INFO = oc.SQL_SUCCESS_WITH_INFO;
const SQL_NO_DATA = oc.SQL_NO_DATA;
const SQL_NULL_DATA = oc.SQL_NULL_DATA;
const SQL_HANDLE_ENV = oc.SQL_HANDLE_ENV;
const SQL_HANDLE_DBC = oc.SQL_HANDLE_DBC;
const SQL_HANDLE_STMT = oc.SQL_HANDLE_STMT;
const SQL_ATTR_ODBC_VERSION = oc.SQL_ATTR_ODBC_VERSION;
const SQL_OV_3 = oc.SQL_OV_3;
const SQL_ATTR_AUTOCOMMIT = oc.SQL_ATTR_AUTOCOMMIT;
const SQL_AUTOCOMMIT_ON = oc.SQL_AUTOCOMMIT_ON;
const SQL_AUTOCOMMIT_OFF = oc.SQL_AUTOCOMMIT_OFF;
const SQL_DRIVER_NOPROMPT = oc.SQL_DRIVER_NOPROMPT;
const SQL_C_CHAR = oc.SQL_C_CHAR;
const SQL_C_SBIGINT = oc.SQL_C_SBIGINT;
const SQL_C_DOUBLE = oc.SQL_C_DOUBLE;
const SQL_C_BIT = oc.SQL_C_BIT;
const SQL_C_SLONG = oc.SQL_C_SLONG;
const SQL_VARCHAR = oc.SQL_VARCHAR;
const SQL_INTEGER = oc.SQL_INTEGER;
const SQL_BIGINT = oc.SQL_BIGINT;
const SQL_FLOAT = oc.SQL_FLOAT;
const SQL_PARAM_INPUT = oc.SQL_PARAM_INPUT;
const SQL_COMMIT = oc.SQL_COMMIT;
const SQL_ROLLBACK = oc.SQL_ROLLBACK;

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

    /// 毒化连接：断开后不归还池，标记为永不可用。
    fn poisonConn(self: *MsSqlDb, dbc: SQLHDBC) void {
        _ = odbc.SQLDisconnect(dbc);
        self.mutex.lockUncancelable(self.io);
        defer self.mutex.unlock(self.io);
        for (self.conns) |c| {
            if (c == dbc) return; // 保持 free[i] = false，永不归还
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

        // 获取 SCOPE_IDENTITY()（INSERT 后的自增 ID，不跨触发器泄漏）
        var last_id: u64 = 0;
        {
            _ = odbc.SQLCloseCursor(stmt);
            const id_sql = "SELECT SCOPE_IDENTITY()";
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
        const q = pq.normalized();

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

        if (total == 0) {
            self.logElapsed("sql.db.page", start);
            return .{ .records = &.{}, .total = 0, .page = q.page, .page_size = q.page_size };
        }

        // 分页数据查询（OFFSET FETCH 需要 ORDER BY）
        const has_order = !std.mem.eql(u8, base_sql, sql); // stripOrderBy 裁剪了说明有 ORDER BY
        const order_suffix: []const u8 = if (has_order) "" else " ORDER BY (SELECT NULL)";
        const paged_sql = std.fmt.allocPrint(
            arena,
            "{s}{s} OFFSET {d} ROWS FETCH NEXT {d} ROWS ONLY",
            .{ sql, order_suffix, q.offset(), q.page_size },
        ) catch return error.OutOfMemory;

        const records = try self.query(T, paged_sql, params, arena);

        self.logElapsed("sql.db.page", start);
        return .{ .records = records, .total = total, .page = q.page, .page_size = q.page_size };
    }

    // ── 事务 ──────────────────────────────────────────────────────────

    pub const Tx = struct {
        db: *MsSqlDb,
        dbc: SQLHDBC,
        finished: bool = false,

        pub fn query(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.queryWith(self.dbc, T, sql, params, arena);
        }

        pub fn queryOne(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.queryOneWith(self.dbc, T, sql, params, arena);
        }

        pub fn exec(self: *Tx, sql: []const u8, params: anytype) Error!root.ExecResult {
            if (self.finished) return error.InvalidConfiguration;
            return self.db.execWith(self.dbc, sql, params);
        }

        pub fn commit(self: *Tx) Error!void {
            if (self.finished) return error.InvalidConfiguration;
            if (!sqlOk(odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_COMMIT))) {
                // Commit failed — rollback, but leave cleanup to deinit
                _ = odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_ROLLBACK);
                return error.ServerError;
            }
            self.finished = true;
            self.restoreAndRelease();
        }

        pub fn rollback(self: *Tx) Error!void {
            if (self.finished) return error.InvalidConfiguration;
            _ = odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_ROLLBACK);
            self.finished = true;
            self.restoreAndRelease();
        }

        pub fn deinit(self: *Tx) void {
            if (self.finished) return;
            self.finished = true;
            _ = odbc.SQLEndTran(SQL_HANDLE_DBC, self.dbc, SQL_ROLLBACK);
            self.restoreAndRelease();
        }

        fn restoreAndRelease(self: *Tx) void {
            const ok = sqlOk(odbc.SQLSetConnectAttr(
                self.dbc,
                SQL_ATTR_AUTOCOMMIT,
                @ptrFromInt(SQL_AUTOCOMMIT_ON),
                0,
            ));
            if (ok) {
                self.db.releaseConn(self.dbc);
            } else {
                // Autocommit restore failed — poison this connection (don't return to pool)
                self.db.poisonConn(self.dbc);
            }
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

    const ParamStorage = oc.ParamStorage;
    const bindAllParams = oc.bindAllParams;
    const readRow = oc.readRow;
};
