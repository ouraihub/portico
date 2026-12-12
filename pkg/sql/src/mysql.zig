//! MySQL 后端：基于 myzql 连接池，实现统一数据库接口。

const std = @import("std");
const myzql = @import("myzql");
const Pool = myzql.pool.Pool;
const Conn = myzql.conn.Conn;
const MyzqlConfig = myzql.config.Config;
const BinaryResultRow = myzql.result.BinaryResultRow;
const ErrorPacket = myzql.protocol.generic_response.ErrorPacket;
const root = @import("root.zig");
const core = @import("core");

const log_mod = @import("log");
const Logger = log_mod.Logger;

const Allocator = std.mem.Allocator;
const Io = std.Io;

pub const Config = struct {
    host: []const u8 = "127.0.0.1",
    port: u16 = 3306,
    username: []const u8 = "root",
    password: []const u8 = "",
    database: []const u8 = "",
    pool_size: u16 = 10,
};

pub const MySqlDb = struct {
    pool: Pool,
    io: Io,
    allocator: Allocator,
    logger: Logger,

    pub const Error = error{ PoolExhausted, ServerError, ConnectionError, OutOfMemory };
    pub const backend = root.Backend.mysql;

    /// DI 容器自动调用。注入 Allocator、std.Io、Logger、Config。
    pub fn init(allocator: Allocator, io: Io, logger: Logger, cfg: Config) Error!MySqlDb {
        // myzql 要求 [:0]const u8；Pool.init 会克隆，所以这里用完即释放。
        const db_z = allocator.dupeSentinel(u8, cfg.database, 0) catch return error.OutOfMemory;
        defer allocator.free(db_z);
        const user_z = allocator.dupeSentinel(u8, cfg.username, 0) catch return error.OutOfMemory;
        defer allocator.free(user_z);

        const myz_cfg: MyzqlConfig = .{
            .password = cfg.password,
            .database = db_z,
            .username = user_z,
            .address = toAddress(cfg.host, cfg.port),
        };

        const pool = Pool.init(allocator, &myz_cfg, .{
            .max_size = @intCast(cfg.pool_size),
        }) catch return error.ConnectionError;

        return .{ .pool = pool, .io = io, .allocator = allocator, .logger = logger };
    }

    pub fn deinit(self: *MySqlDb) void {
        self.pool.deinit(self.io);
    }

    // ── 查询 API ──────────────────────────────────────────────────────

    /// 查询多行，映射为 `[]T`。字符串字段深拷贝到 arena。
    pub fn query(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = self.pool.acquireManaged(self.io) catch return error.PoolExhausted;
        defer mc.deinit(self.io);

        var prep = mc.prepare(self.allocator, self.io, sql) catch return error.ConnectionError;
        defer prep.deinit(self.allocator, self.io);
        const stmt = switch (prep) {
            .stmt => |s| s,
            .err => return error.ServerError,
        };

        const exec_res = mc.conn.execute(self.io, &stmt, params) catch return error.ConnectionError;
        var rows = switch (exec_res) {
            .rows => |r| r,
            .err => return error.ServerError,
            .ok => return arena.alloc(T, 0) catch return error.OutOfMemory,
        };

        var list: std.ArrayList(T) = .empty;
        var it = rows.iter();
        while (true) {
            const row_res = it.next(self.io) catch return error.ConnectionError;
            const row: BinaryResultRow = row_res orelse break;
            const item = row.structCreate(T, arena) catch return error.ConnectionError;
            list.append(arena, item.*) catch return error.OutOfMemory;
        }
        self.logElapsed("sql.db.query", start);
        return list.items;
    }

    /// 查询单行，映射为 `?T`。无结果返回 null。
    pub fn queryOne(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = self.pool.acquireManaged(self.io) catch return error.PoolExhausted;
        defer mc.deinit(self.io);

        var prep = mc.prepare(self.allocator, self.io, sql) catch return error.ConnectionError;
        defer prep.deinit(self.allocator, self.io);
        const stmt = switch (prep) {
            .stmt => |s| s,
            .err => return error.ServerError,
        };

        const exec_res = mc.conn.execute(self.io, &stmt, params) catch return error.ConnectionError;
        var rows = switch (exec_res) {
            .rows => |r| r,
            .err => return error.ServerError,
            .ok => return null,
        };

        const first = rows.first(self.io) catch return error.ConnectionError;
        const row: BinaryResultRow = first orelse return null;
        const item = row.structCreate(T, arena) catch return error.ConnectionError;
        self.logElapsed("sql.db.query_one", start);
        return item.*;
    }

    /// 执行写操作（INSERT / UPDATE / DELETE）。
    pub fn exec(self: *MySqlDb, sql: []const u8, params: anytype) Error!root.ExecResult {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = self.pool.acquireManaged(self.io) catch return error.PoolExhausted;
        defer mc.deinit(self.io);

        var prep = mc.prepare(self.allocator, self.io, sql) catch return error.ConnectionError;
        defer prep.deinit(self.allocator, self.io);
        const stmt = switch (prep) {
            .stmt => |s| s,
            .err => return error.ServerError,
        };

        const exec_res = mc.conn.execute(self.io, &stmt, params) catch return error.ConnectionError;
        const result = switch (exec_res) {
            .ok => |ok| root.ExecResult{ .affected_rows = ok.affected_rows, .last_insert_id = ok.last_insert_id },
            .err => return error.ServerError,
            .rows => return error.ServerError,
        };
        self.logElapsed("sql.db.exec", start);
        return result;
    }

    /// 分页查询。自动生成 COUNT 和 LIMIT/OFFSET。
    pub fn page(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, pq: core.PageQuery, arena: Allocator) Error!core.PageResult(T) {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = self.pool.acquireManaged(self.io) catch return error.PoolExhausted;
        defer mc.deinit(self.io);

        // 1. COUNT
        const count_sql = std.fmt.allocPrint(arena, "SELECT COUNT(*) AS cnt FROM ({s}) _t", .{sql}) catch
            return error.OutOfMemory;
        const total = blk: {
            var prep = mc.prepare(self.allocator, self.io, count_sql) catch return error.ConnectionError;
            defer prep.deinit(self.allocator, self.io);
            const stmt = switch (prep) {
                .stmt => |s| s,
                .err => return error.ServerError,
            };
            const res = mc.conn.execute(self.io, &stmt, params) catch return error.ConnectionError;
            var rows = switch (res) {
                .rows => |r| r,
                .err => return error.ServerError,
                .ok => break :blk @as(u64, 0),
            };
            const CountRow = struct { cnt: i64 };
            const first = rows.first(self.io) catch return error.ConnectionError;
            const row: BinaryResultRow = first orelse break :blk @as(u64, 0);
            const cr = row.structCreate(CountRow, arena) catch return error.ConnectionError;
            break :blk @as(u64, @intCast(@max(cr.cnt, 0)));
        };

        if (total == 0) {
            const empty = arena.alloc(T, 0) catch return error.OutOfMemory;
            return .{ .records = empty, .total = 0, .page = pq.page, .page_size = pq.page_size };
        }

        // 2. 数据页
        const data_sql = std.fmt.allocPrint(arena, "{s} LIMIT {d} OFFSET {d}", .{
            sql, pq.page_size, pq.offset(),
        }) catch return error.OutOfMemory;

        var prep2 = mc.prepare(self.allocator, self.io, data_sql) catch return error.ConnectionError;
        defer prep2.deinit(self.allocator, self.io);
        const stmt2 = switch (prep2) {
            .stmt => |s| s,
            .err => return error.ServerError,
        };

        const exec_res = mc.conn.execute(self.io, &stmt2, params) catch return error.ConnectionError;
        var rows = switch (exec_res) {
            .rows => |r| r,
            .err => return error.ServerError,
            .ok => {
                const empty = arena.alloc(T, 0) catch return error.OutOfMemory;
                return .{ .records = empty, .total = total, .page = pq.page, .page_size = pq.page_size };
            },
        };

        var list: std.ArrayList(T) = .empty;
        var it = rows.iter();
        while (true) {
            const row_res = it.next(self.io) catch return error.ConnectionError;
            const row: BinaryResultRow = row_res orelse break;
            const item = row.structCreate(T, arena) catch return error.ConnectionError;
            list.append(arena, item.*) catch return error.OutOfMemory;
        }

        self.logElapsed("sql.db.page", start);
        return .{ .records = list.items, .total = total, .page = pq.page, .page_size = pq.page_size };
    }

    // ── 事务 ──────────────────────────────────────────────────────────

    pub const Tx = struct {
        mc: Pool.ManagedConn,
        db: *MySqlDb,
        committed: bool = false,

        /// 事务内查询多行。
        pub fn query(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
            var prep = self.mc.prepare(self.db.allocator, self.db.io, sql) catch return error.ConnectionError;
            defer prep.deinit(self.db.allocator, self.db.io);
            const stmt = switch (prep) {
                .stmt => |s| s,
                .err => return error.ServerError,
            };
            const exec_res = self.mc.conn.execute(self.db.io, &stmt, params) catch return error.ConnectionError;
            var rows = switch (exec_res) {
                .rows => |r| r,
                .err => return error.ServerError,
                .ok => return arena.alloc(T, 0) catch return error.OutOfMemory,
            };
            var list: std.ArrayList(T) = .empty;
            var it = rows.iter();
            while (true) {
                const row_res = it.next(self.db.io) catch return error.ConnectionError;
                const row: BinaryResultRow = row_res orelse break;
                const item = row.structCreate(T, arena) catch return error.ConnectionError;
                list.append(arena, item.*) catch return error.OutOfMemory;
            }
            return list.items;
        }

        /// 事务内查询单行。
        pub fn queryOne(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
            var prep = self.mc.prepare(self.db.allocator, self.db.io, sql) catch return error.ConnectionError;
            defer prep.deinit(self.db.allocator, self.db.io);
            const stmt = switch (prep) {
                .stmt => |s| s,
                .err => return error.ServerError,
            };
            const exec_res = self.mc.conn.execute(self.db.io, &stmt, params) catch return error.ConnectionError;
            var rows = switch (exec_res) {
                .rows => |r| r,
                .err => return error.ServerError,
                .ok => return null,
            };
            const first = rows.first(self.db.io) catch return error.ConnectionError;
            const row: BinaryResultRow = first orelse return null;
            const item = row.structCreate(T, arena) catch return error.ConnectionError;
            return item.*;
        }

        /// 事务内执行写操作。
        pub fn exec(self: *Tx, sql: []const u8, params: anytype) Error!root.ExecResult {
            var prep = self.mc.prepare(self.db.allocator, self.db.io, sql) catch return error.ConnectionError;
            defer prep.deinit(self.db.allocator, self.db.io);
            const stmt = switch (prep) {
                .stmt => |s| s,
                .err => return error.ServerError,
            };
            const res = self.mc.conn.execute(self.db.io, &stmt, params) catch return error.ConnectionError;
            return switch (res) {
                .ok => |ok| .{ .affected_rows = ok.affected_rows, .last_insert_id = ok.last_insert_id },
                .err => error.ServerError,
                .rows => error.ServerError,
            };
        }

        pub fn commit(self: *Tx) Error!void {
            _ = self.mc.query(self.db.io, "COMMIT") catch return error.ConnectionError;
            self.committed = true;
        }

        pub fn rollback(self: *Tx) void {
            _ = self.mc.query(self.db.io, "ROLLBACK") catch {};
        }

        pub fn deinit(self: *Tx) void {
            if (!self.committed) self.rollback();
            self.mc.deinit(self.db.io);
        }
    };

    pub fn begin(self: *MySqlDb) Error!Tx {
        var mc = self.pool.acquireManaged(self.io) catch return error.PoolExhausted;
        _ = mc.query(self.io, "BEGIN") catch {
            mc.deinit(self.io);
            return error.ConnectionError;
        };
        return .{ .mc = mc, .db = self };
    }

    // ── 内部 ──────────────────────────────────────────────────────────


    fn logElapsed(self: *const MySqlDb, comptime event: []const u8, start: Io.Clock.Timestamp) void {
        self.logger.debug(event, .{
            .elapsed_us = start.durationTo(Io.Clock.Timestamp.now(self.io, .awake)).raw.toMicroseconds(),
        });
    }

    fn toAddress(host: []const u8, port: u16) myzql.config.Address {
        return .{ .host = .{ .name = .{ .bytes = host }, .port = port } };
    }
};
