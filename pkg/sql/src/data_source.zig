//! Runtime selection between the SQLite and MySQL SQL backends.

const std = @import("std");
const core = @import("core");
const root = @import("root.zig");
const Logger = @import("log").Logger;
const sqlite = @import("sqlite.zig");
const mysql = @import("mysql.zig");

/// Owns the selected backend. Keep its address stable while a transaction borrows it.
/// Stop callers and release all transactions before deinitializing it.
pub const DataSource = union(enum) {
    sqlite: sqlite.SqliteDb,
    mysql: mysql.MySqlDb,

    pub const Config = union(enum) {
        sqlite: sqlite.Config,
        mysql: mysql.Config,
    };
    pub const Error = sqlite.SqliteDb.Error || mysql.MySqlDb.Error;

    /// Initializes only the selected backend; a connection failure never falls back.
    pub fn init(allocator: std.mem.Allocator, io: std.Io, logger: Logger, config: Config) Error!DataSource {
        return switch (config) {
            .sqlite => |cfg| .{ .sqlite = try sqlite.SqliteDb.init(allocator, io, logger, cfg) },
            .mysql => |cfg| .{ .mysql = try mysql.MySqlDb.init(allocator, io, logger, cfg) },
        };
    }

    pub fn deinit(self: *DataSource) void {
        switch (self.*) {
            inline else => |*db| db.deinit(),
        }
        self.* = undefined;
    }

    /// Executes parameterized SQL; results borrow storage from the caller's arena.
    /// SQL must be supported by both engines for a portable caller.
    pub fn query(self: *DataSource, comptime T: type, sql: []const u8, params: anytype, arena: std.mem.Allocator) Error![]T {
        return switch (self.*) {
            inline else => |*db| db.query(T, sql, params, arena),
        };
    }

    /// Reads one row, or returns null for an empty result.
    pub fn queryOne(self: *DataSource, comptime T: type, sql: []const u8, params: anytype, arena: std.mem.Allocator) Error!?T {
        return switch (self.*) {
            inline else => |*db| db.queryOne(T, sql, params, arena),
        };
    }

    /// Executes one statement without a row result.
    pub fn exec(self: *DataSource, sql: []const u8, params: anytype) Error!root.ExecResult {
        return switch (self.*) {
            inline else => |*db| db.exec(sql, params),
        };
    }

    /// Paginates a query. Supply a deterministic ORDER BY, without LIMIT or OFFSET.
    pub fn page(self: *DataSource, comptime T: type, sql: []const u8, params: anytype, pq: core.PageQuery, arena: std.mem.Allocator) Error!core.PageResult(T) {
        return switch (self.*) {
            inline else => |*db| db.page(T, sql, params, pq.normalized(), arena),
        };
    }

    /// Borrows a single connection; call Tx.deinit even after a successful commit.
    pub fn begin(self: *DataSource) Error!Tx {
        return switch (self.*) {
            .sqlite => |*db| .{ .sqlite = try db.begin() },
            .mysql => |*db| .{ .mysql = try db.begin() },
        };
    }

    /// Single-owner transaction. Do not use concurrently or copy it.
    pub const Tx = union(enum) {
        sqlite: sqlite.SqliteDb.Tx,
        mysql: mysql.MySqlDb.Tx,

        pub fn query(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: std.mem.Allocator) Error![]T {
            return switch (self.*) {
                inline else => |*tx| tx.query(T, sql, params, arena),
            };
        }

        pub fn queryOne(self: *Tx, comptime T: type, sql: []const u8, params: anytype, arena: std.mem.Allocator) Error!?T {
            return switch (self.*) {
                inline else => |*tx| tx.queryOne(T, sql, params, arena),
            };
        }

        pub fn exec(self: *Tx, sql: []const u8, params: anytype) Error!root.ExecResult {
            return switch (self.*) {
                inline else => |*tx| tx.exec(sql, params),
            };
        }

        /// Ends the transaction on success; do not issue more statements after commit.
        pub fn commit(self: *Tx) Error!void {
            return switch (self.*) {
                inline else => |*tx| tx.commit(),
            };
        }

        /// Rolls back uncommitted work and releases the connection.
        pub fn deinit(self: *Tx) void {
            switch (self.*) {
                inline else => |*tx| tx.deinit(),
            }
            self.* = undefined;
        }
    };
};
