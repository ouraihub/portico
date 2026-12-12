//! MySQL 后端：基于 myzql 连接池，实现统一数据库接口。

const std = @import("std");
const myzql = @import("myzql");
const Pool = myzql.pool.Pool;
const Conn = myzql.conn.Conn;
const constants = myzql.constants;
const ExecuteRequest = myzql.protocol.prepared_statements.ExecuteRequest;
const PreparedStatement = myzql.result.PreparedStatement;
const BinaryRows = myzql.result.ResultSet(BinaryResultRow);
const BinaryResult = myzql.result.QueryResult(BinaryResultRow);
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
    /// Nonempty: the pinned MySQL driver does not support empty credentials.
    password: []const u8 = "",
    database: []const u8 = "",
    pool_size: u16 = 10,
    /// Require TLS for this connection; certificate verification is always enabled.
    tls: bool = false,
    /// Optional PEM CA bundle path used for certificate verification.
    tls_ca: ?[]const u8 = null,
};

pub const MySqlDb = struct {
    // Connections borrow the pool's config, including if the DB value moves.
    pool: *Pool,
    io: Io,
    allocator: Allocator,
    logger: Logger,

    pub const Error = error{ PoolExhausted, ServerError, ConnectionError, OutOfMemory, Constraint, Busy, InvalidConfiguration };
    pub const backend = root.Backend.mysql;

    /// DI 容器自动调用。注入 Allocator、std.Io、Logger、Config。
    pub fn init(allocator: Allocator, io: Io, logger: Logger, cfg: Config) Error!MySqlDb {
        const address = try validatedAddress(cfg);
        if (cfg.username.len == 0 or cfg.password.len == 0 or
            std.mem.indexOfScalar(u8, cfg.password, 0) != null) return error.InvalidConfiguration;
        const db_z = try allocator.dupeSentinel(u8, cfg.database, 0);
        defer allocator.free(db_z);
        const user_z = try allocator.dupeSentinel(u8, cfg.username, 0);
        defer allocator.free(user_z);

        const myz_cfg: MyzqlConfig = .{
            .password = cfg.password,
            .database = db_z,
            .username = user_z,
            .address = address,
            .ssl = cfg.tls,
            .ssl_verify = true,
            .ssl_ca = cfg.tls_ca,
        };

        const pool = try allocator.create(Pool);
        errdefer allocator.destroy(pool);
        pool.* = Pool.init(allocator, &myz_cfg, .{ .max_size = cfg.pool_size }) catch |err| return mapDriverError(err);
        errdefer pool.deinit(io);
        // Validate connectivity and authentication before returning a usable database.
        const conn = pool.acquire(io) catch |err| return mapDriverError(err);
        pool.release(conn, io);
        return .{ .pool = pool, .io = io, .allocator = allocator, .logger = logger };
    }

    pub fn deinit(self: *MySqlDb) void {
        self.pool.deinit(self.io);
        self.allocator.destroy(self.pool);
    }

    pub fn query(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = try self.acquire();
        defer mc.deinit(self.io);
        const records = try self.read(T, false, mc.conn, sql, params, arena);
        self.logElapsed("sql.db.query", start);
        return records;
    }

    pub fn queryOne(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = try self.acquire();
        defer mc.deinit(self.io);
        const record = try self.read(T, true, mc.conn, sql, params, arena);
        self.logElapsed("sql.db.query_one", start);
        return record;
    }

    pub fn exec(self: *MySqlDb, sql: []const u8, params: anytype) Error!root.ExecResult {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = try self.acquire();
        defer mc.deinit(self.io);
        const result = try self.execOn(mc.conn, sql, params);
        self.logElapsed("sql.db.exec", start);
        return result;
    }

    pub fn page(self: *MySqlDb, comptime T: type, sql: []const u8, params: anytype, pq: core.PageQuery, arena: Allocator) Error!core.PageResult(T) {
        const start = Io.Clock.Timestamp.now(self.io, .awake);
        var mc = try self.acquire();
        defer mc.deinit(self.io);

        const count_sql = try std.fmt.allocPrint(arena, "SELECT COUNT(*) AS cnt FROM ({s}) _t", .{sql});
        defer arena.free(count_sql);
        const count = try self.read(struct { cnt: u64 }, true, mc.conn, count_sql, params, arena);
        const total = if (count) |c| c.cnt else 0;
        const records = if (total == 0) try arena.alloc(T, 0) else blk: {
            const data_sql = try std.fmt.allocPrint(arena, "{s} LIMIT {d} OFFSET {d}", .{ sql, pq.page_size, pq.offset() });
            defer arena.free(data_sql);
            break :blk try self.read(T, false, mc.conn, data_sql, params, arena);
        };
        self.logElapsed("sql.db.page", start);
        return .{ .records = records, .total = total, .page = pq.page, .page_size = pq.page_size };
    }

    pub const Tx = struct {
        mc: Pool.ManagedConn,
        db: *MySqlDb,
        finished: bool = false,

        pub fn query(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error![]T {
            if (self.finished) return error.ConnectionError;
            return self.db.read(T, false, self.mc.conn, sql, params, arena);
        }

        pub fn queryOne(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: Allocator) Error!?T {
            if (self.finished) return error.ConnectionError;
            return self.db.read(T, true, self.mc.conn, sql, params, arena);
        }

        pub fn exec(self: *Tx, sql: []const u8, params: anytype) Error!root.ExecResult {
            if (self.finished) return error.ConnectionError;
            return self.db.execOn(self.mc.conn, sql, params);
        }

        pub fn commit(self: *Tx) Error!void {
            if (self.finished) return error.ConnectionError;
            try self.db.control(self.mc.conn, "COMMIT", false);
            self.finished = true;
        }

        pub fn rollback(self: *Tx) void {
            if (self.finished) return;
            // Even a server ERR packet on ROLLBACK leaves session state uncertain.
            self.db.control(self.mc.conn, "ROLLBACK", false) catch {
                self.mc.conn.connected = false;
            };
            self.finished = true;
        }

        pub fn deinit(self: *Tx) void {
            self.rollback();
            self.mc.deinit(self.db.io);
            self.* = undefined;
        }
    };

    pub fn begin(self: *MySqlDb) Error!Tx {
        var mc = try self.acquire();
        errdefer {
            mc.conn.connected = false;
            mc.deinit(self.io);
        }
        try self.control(mc.conn, "BEGIN", true);
        return .{ .mc = mc, .db = self };
    }

    fn acquire(self: *MySqlDb) Error!Pool.ManagedConn {
        return self.pool.acquireManaged(self.io) catch |err| return mapDriverError(err);
    }

    fn control(self: *MySqlDb, conn: *Conn, sql: []const u8, in_tx: bool) Error!void {
        try checkReady(conn);
        const result = conn.query(self.io, sql) catch |err| return discard(conn, err);
        switch (result) {
            .ok => |ok| {
                try checkStatus(conn, ok.status_flags);
                const flags = ok.status_flags orelse return discard(conn, error.UnexpectedResponse);
                if ((flags & constants.SERVER_STATUS_IN_TRANS != 0) != in_tx)
                    return discard(conn, error.UnexpectedResponse);
            },
            .err => |err| return mapServerError(err),
            .rows => return discard(conn, error.UnexpectedResponse),
        }
    }

    fn read(self: *MySqlDb, comptime T: type, comptime one: bool, conn: *Conn, sql: []const u8, params: anytype, arena: Allocator) Error!(if (one) ?T else []T) {
        var prep = try self.prepare(conn, sql);
        defer prep.deinit(self.allocator, self.io);
        const result = try execute(conn, self.io, &prep.stmt, params);

        var first: ?T = null;
        var records: std.ArrayList(T) = .empty;
        switch (result) {
            .ok => |ok| try checkStatus(conn, ok.status_flags),
            .err => |err| return mapServerError(err),
            .rows => |rows| {
                // A mapping/allocation error must not leave pending packets on a
                // connection that the transaction or pool may use again.
                while (try nextRow(rows, self.io)) |row| {
                    errdefer drainRows(rows, self.io) catch {};
                    if (one) {
                        if (first == null) first = try readRow(T, row, arena);
                    } else {
                        try records.ensureUnusedCapacity(arena, 1);
                        records.appendAssumeCapacity(try readRow(T, row, arena));
                    }
                }
            },
        }
        return if (one) first else records.items;
    }

    fn execOn(self: *MySqlDb, conn: *Conn, sql: []const u8, params: anytype) Error!root.ExecResult {
        var prep = try self.prepare(conn, sql);
        defer prep.deinit(self.allocator, self.io);
        const result = try execute(conn, self.io, &prep.stmt, params);
        return switch (result) {
            .ok => |ok| blk: {
                try checkStatus(conn, ok.status_flags);
                break :blk .{ .affected_rows = ok.affected_rows, .last_insert_id = ok.last_insert_id };
            },
            .err => |err| mapServerError(err),
            .rows => |rows| blk: {
                try drainRows(rows, self.io);
                break :blk error.ServerError;
            },
        };
    }

    fn prepare(self: *MySqlDb, conn: *Conn, sql: []const u8) Error!myzql.result.PrepareResult {
        try checkReady(conn);
        const prep = conn.prepare(self.allocator, self.io, sql) catch |err| return discard(conn, err);
        return switch (prep) {
            .stmt => prep,
            .err => |err| mapServerError(err),
        };
    }

    fn logElapsed(self: *const MySqlDb, comptime event: []const u8, start: Io.Clock.Timestamp) void {
        self.logger.debug(event, .{
            .elapsed_us = start.durationTo(Io.Clock.Timestamp.now(self.io, .awake)).raw.toMicroseconds(),
        });
    }
};

fn mapDriverError(err: anyerror) MySqlDb.Error {
    return switch (err) {
        error.OutOfMemory => error.OutOfMemory,
        error.PoolExhausted => error.PoolExhausted,
        else => error.ConnectionError,
    };
}

fn mapServerError(e: ErrorPacket) MySqlDb.Error {
    return switch (e.error_code) {
        1022, 1048, 1062, 1169, 1216, 1217, 1364, 1451, 1452, 1586, 3819, 4025 => error.Constraint,
        1205, 1213, 3572 => error.Busy,
        else => if (e.sql_state_marker == '#' and std.mem.startsWith(u8, e.sql_state, "23")) error.Constraint else error.ServerError,
    };
}

fn validatedAddress(cfg: Config) MySqlDb.Error!myzql.config.Address {
    if (cfg.port == 0 or cfg.pool_size == 0) return error.InvalidConfiguration;
    if (cfg.tls_ca) |path| {
        if (!cfg.tls or path.len == 0 or std.mem.indexOfScalar(u8, path, 0) != null)
            return error.InvalidConfiguration;
    }
    if (std.mem.indexOfScalar(u8, cfg.username, 0) != null or std.mem.indexOfScalar(u8, cfg.database, 0) != null)
        return error.InvalidConfiguration;

    const bracketed = cfg.host.len >= 2 and cfg.host[0] == '[' and cfg.host[cfg.host.len - 1] == ']';
    const host = if (bracketed) cfg.host[1 .. cfg.host.len - 1] else cfg.host;
    if (Io.net.IpAddress.parse(host, cfg.port)) |ip| {
        if (bracketed and ip != .ip6) return error.InvalidConfiguration;
        const is_loopback = switch (ip) {
            .ip4 => |ip4| ip4.bytes[0] == 127,
            .ip6 => |ip6| std.mem.eql(u8, &ip6.bytes, &Io.net.Ip6Address.loopback(0).bytes) or
                (std.mem.eql(u8, ip6.bytes[0..12], &.{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255 }) and ip6.bytes[12] == 127),
        };
        if (!cfg.tls and !is_loopback) return error.InvalidConfiguration;
        return .{ .ip = ip };
    } else |_| {}
    if (bracketed) return error.InvalidConfiguration;

    const name = Io.net.HostName.init(host) catch return error.InvalidConfiguration;
    if (!cfg.tls) {
        if (!std.ascii.eqlIgnoreCase(host, "localhost") and !std.ascii.eqlIgnoreCase(host, "localhost."))
            return error.InvalidConfiguration;
        // Never resolve a plaintext hostname through DNS or the hosts file.
        return .{ .ip = .{ .ip4 = .loopback(cfg.port) } };
    }
    return .{ .host = .{ .name = name, .port = cfg.port } };
}

fn discard(conn: *Conn, err: anyerror) MySqlDb.Error {
    conn.connected = false;
    return mapDriverError(err);
}

fn checkReady(conn: *Conn) MySqlDb.Error!void {
    if (!conn.connected or conn.writer.pos != 0 or conn.reader.pos != conn.reader.len)
        return discard(conn, error.ConnectionNotReady);
}

fn checkStatus(conn: *Conn, status: ?u16) MySqlDb.Error!void {
    // The wrapper only supports one result set. A connection with an extra
    // response pending cannot be reused, even if the first result was valid.
    if ((status orelse 0) & constants.SERVER_MORE_RESULTS_EXISTS != 0)
        return discard(conn, error.UnexpectedResponse);
}

fn nextRow(rows: BinaryRows, io: Io) MySqlDb.Error!?BinaryResultRow {
    const result = rows.readRow(io) catch |err| return discard(rows.conn, err);
    switch (result) {
        .row => |row| return row,
        .ok => |ok| {
            try checkStatus(rows.conn, ok.status_flags);
            return null;
        },
        .err => |err| return mapServerError(err),
    }
}

fn drainRows(rows: BinaryRows, io: Io) MySqlDb.Error!void {
    while (try nextRow(rows, io) != null) {}
}

fn isBlob(comptime T: type) bool {
    return T == root.Blob or T == ?root.Blob;
}

fn execute(conn: *Conn, io: Io, stmt: *const PreparedStatement, params: anytype) MySqlDb.Error!BinaryResult {
    try checkReady(conn);
    const types = @typeInfo(@TypeOf(params)).@"struct".field_types;
    if (types.len != stmt.params.len) return error.ServerError;
    const needs_encoding = comptime blk: {
        for (types) |T| {
            if (isBlob(T) or T == bool or T == ?bool or T == @TypeOf(null)) break :blk true;
        }
        break :blk false;
    };
    if (!needs_encoding) return conn.execute(io, stmt, params) catch |err| return discard(conn, err);
    writeParameterPacket(conn, stmt, params) catch |err| return discard(conn, err);
    conn.writer.flush(io) catch |err| return discard(conn, err);
    const packet = conn.readPacket(io) catch |err| return discard(conn, err);
    return BinaryResult.init(&packet, conn, io) catch |err| return discard(conn, err);
}

fn writeParameterPacket(conn: *Conn, stmt: *const PreparedStatement, params: anytype) !void {
    const types = @typeInfo(@TypeOf(params)).@"struct".field_types;
    comptime var wire_types: [types.len]type = undefined;
    inline for (types, 0..) |T, i| {
        wire_types[i] = switch (T) {
            root.Blob => []const u8,
            ?root.Blob, @TypeOf(null) => ?[]const u8,
            bool => u8,
            ?bool => ?u8,
            comptime_int => if (params[i] > std.math.maxInt(i64)) u64 else i64,
            comptime_float => f64,
            else => T,
        };
    }
    var wire: @Tuple(&wire_types) = undefined;
    inline for (types, 0..) |T, i| {
        wire[i] = switch (T) {
            root.Blob => params[i].bytes,
            ?root.Blob => if (params[i]) |blob| blob.bytes else null,
            bool => @intFromBool(params[i]),
            ?bool => if (params[i]) |value| @intFromBool(value) else null,
            else => params[i],
        };
    }
    // myzql has no Blob parameter type. Its length-encoded string payload is
    // also the BLOB wire format, but the string type would allow transcoding.
    // Retag just the Blob parameters in COM_STMT_EXECUTE before flushing.
    const req: ExecuteRequest = .{ .capabilities = conn.capabilities, .prep_stmt = stmt };
    try conn.writer.writePacketWithParams(0, req, wire);
    const type_offset = 4 + 10 + (types.len + 7) / 8 + 1; // header, execute prefix, null bitmap, bind flag
    inline for (types, 0..) |T, i| {
        if (isBlob(T)) conn.writer.buf[type_offset + 2 * i] = @backingInt(constants.EnumFieldType.MYSQL_TYPE_BLOB);
        if (T == @TypeOf(null)) conn.writer.buf[type_offset + 2 * i] = @backingInt(constants.EnumFieldType.MYSQL_TYPE_NULL);
    }
}

fn borrowedType(comptime T: type) type {
    if (T == root.Blob) return []const u8;
    return switch (@typeInfo(T)) {
        .optional => |o| ?borrowedType(o.child),
        .pointer => |p| if (p.size == .slice and p.child == u8) []const u8 else T,
        else => T,
    };
}

fn ownValue(comptime T: type, value: borrowedType(T), arena: Allocator) Allocator.Error!T {
    if (T == root.Blob) return .{ .bytes = try arena.dupe(u8, value) };
    return switch (@typeInfo(T)) {
        .optional => |o| if (value) |v| try ownValue(o.child, v, arena) else null,
        .pointer => |p| blk: {
            if (p.size != .slice or p.child != u8) break :blk value;
            if (p.sentinel()) |s| break :blk try arena.dupeSentinel(u8, value, s);
            break :blk try arena.dupe(u8, value);
        },
        else => value,
    };
}

fn readRow(comptime T: type, row: BinaryResultRow, arena: Allocator) MySqlDb.Error!T {
    const shape = @typeInfo(T).@"struct";
    comptime var types: [shape.field_types.len]type = undefined;
    inline for (shape.field_types, 0..) |F, i| types[i] = borrowedType(F);
    var borrowed: @Struct(.auto, null, shape.field_names, &types, &@splat(.{})) = undefined;
    row.scan(&borrowed) catch |err| return mapDriverError(err);
    var record: T = undefined;
    inline for (shape.field_names, shape.field_types) |name, F| {
        @field(record, name) = try ownValue(F, @field(borrowed, name), arena);
    }
    return record;
}

test "plaintext MySQL accepts only loopback and pins localhost" {
    const testing = std.testing;
    const address = try validatedAddress(.{ .host = "LOCALHOST." });
    try testing.expectEqual(Io.net.Ip4Address.loopback(3306), address.ip.ip4);
    try testing.expectEqual(Io.net.Ip6Address.loopback(3306), (try validatedAddress(.{ .host = "[::1]" })).ip.ip6);
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "localhost.example" }));
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "192.0.2.1" }));
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "example.com:3306", .tls = true }));
}

test "Blob bind encodes binary, empty and NULL separately" {
    const testing = std.testing;
    const Column = myzql.protocol.column_definition.ColumnDefinition41;
    var columns: [4]Column = undefined;
    var conn: Conn = undefined;
    conn.capabilities = 0;
    var transport: myzql.transport.Transport = undefined;
    conn.writer = .init(testing.allocator, &transport);
    defer conn.writer.deinit();
    var stmt: PreparedStatement = undefined;
    stmt.params = &columns;
    stmt.prep_ok.statement_id = 0;
    try writeParameterPacket(&conn, &stmt, .{ root.Blob{ .bytes = "\x00\xff" }, @as(?root.Blob, .{ .bytes = "" }), @as(?root.Blob, null), 42 });
    try testing.expectEqual(@as(u8, 0b100), conn.writer.buf[14]);
    const blob_type = @backingInt(constants.EnumFieldType.MYSQL_TYPE_BLOB);
    try testing.expectEqualSlices(u8, &.{ blob_type, 0, blob_type, 0, blob_type, 0 }, conn.writer.buf[16..22]);
    try testing.expectEqualSlices(u8, &.{ 2, 0, 255, 0 }, conn.writer.buf[24..28]);
}
