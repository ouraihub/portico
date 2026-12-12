//! Owns the application's selected Portico SQL backend and schema lifecycle.
const std = @import("std");
const sql = @import("sql");
const Logger = @import("portico").log.Logger;

pub const Conn = *sql.DataSource.Tx;
pub const Blob = sql.Blob;
pub const DatabaseConfig = struct { source: sql.DataSource.Config };

pub const Db = struct {
    source: sql.DataSource,
    io: std.Io,

    pub fn init(allocator: std.mem.Allocator, io: std.Io, logger: Logger, config: DatabaseConfig) !Db {
        var source = try sql.DataSource.init(allocator, io, logger, config.source);
        errdefer source.deinit();
        try @import("schema.zig").ensure(&source, allocator);
        return .{ .source = source, .io = io };
    }

    pub fn deinit(self: *Db) void {
        self.source.deinit();
    }
};
