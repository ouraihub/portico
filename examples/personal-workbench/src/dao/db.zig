const std = @import("std");
const sqlite = @import("sqlite3");

pub const DatabaseConfig = struct { path: []const u8 = "workbench.db", io: std.Io };
const Error = error{ Database, Busy, Constraint, OutOfMemory };

fn check(code: c_int) Error!void {
    return switch (code & 255) {
        sqlite.SQLITE_OK => {},
        sqlite.SQLITE_BUSY, sqlite.SQLITE_LOCKED => error.Busy,
        sqlite.SQLITE_CONSTRAINT => error.Constraint,
        sqlite.SQLITE_NOMEM => error.OutOfMemory,
        else => error.Database,
    };
}

pub const Db = struct {
    conn: Conn,
    io: std.Io,
    mutex: std.Io.Mutex = .init,

    pub fn init(allocator: std.mem.Allocator, config: DatabaseConfig) !Db {
        const path = try allocator.dupeSentinel(u8, config.path, 0);
        defer allocator.free(path);
        var handle: ?*sqlite.sqlite3 = null;
        const rc = sqlite.sqlite3_open_v2(path.ptr, &handle, sqlite.SQLITE_OPEN_READWRITE | sqlite.SQLITE_OPEN_CREATE | sqlite.SQLITE_OPEN_FULLMUTEX, null);
        errdefer if (handle) |db| {
            _ = sqlite.sqlite3_close(db);
        };
        try check(rc);
        const conn: Conn = .{ .handle = handle.? };
        try check(sqlite.sqlite3_busy_timeout(conn.handle, 3000));
        try conn.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; BEGIN IMMEDIATE;");
        errdefer conn.exec("ROLLBACK") catch {};
        const version = blk: {
            const query = try conn.prepare("PRAGMA user_version");
            defer query.deinit();
            if (!try query.step()) return error.Database;
            break :blk query.int(0);
        };
        switch (version) {
            0 => try conn.exec(@embedFile("accounts.sql") ++ @embedFile("tasks.sql") ++ @embedFile("records.sql") ++ "PRAGMA user_version=2;"),
            2 => {},
            else => return error.UnsupportedSchema,
        }
        try conn.exec("COMMIT");
        return .{ .conn = conn, .io = config.io };
    }

    pub fn deinit(self: *Db) void {
        const result = sqlite.sqlite3_close(self.conn.handle);
        std.debug.assert(result == sqlite.SQLITE_OK);
    }

    pub fn lock(self: *Db) Conn {
        self.mutex.lockUncancelable(self.io);
        return self.conn;
    }

    pub fn unlock(self: *Db) void {
        self.mutex.unlock(self.io);
    }
};

pub const Conn = struct {
    handle: *sqlite.sqlite3,

    pub fn exec(self: Conn, sql: [:0]const u8) Error!void {
        try check(sqlite.sqlite3_exec(self.handle, sql.ptr, null, null, null));
    }

    pub fn prepare(self: Conn, sql: [:0]const u8) Error!Stmt {
        var stmt: ?*sqlite.sqlite3_stmt = null;
        try check(sqlite.sqlite3_prepare_v2(self.handle, sql.ptr, -1, &stmt, null));
        return .{ .handle = stmt orelse return error.Database };
    }

    pub fn changes(self: Conn) i64 {
        return sqlite.sqlite3_changes64(self.handle);
    }
};

pub const Stmt = struct {
    handle: *sqlite.sqlite3_stmt,

    pub fn deinit(self: Stmt) void {
        _ = sqlite.sqlite3_finalize(self.handle);
    }

    pub fn bind(self: Stmt, index: c_int, value: anytype) Error!void {
        const T = @TypeOf(value);
        switch (@typeInfo(T)) {
            .optional => if (value) |v| try self.bind(index, v) else try check(sqlite.sqlite3_bind_null(self.handle, index)),
            .null => try check(sqlite.sqlite3_bind_null(self.handle, index)),
            .bool => try check(sqlite.sqlite3_bind_int(self.handle, index, @intFromBool(value))),
            .int, .comptime_int => try check(sqlite.sqlite3_bind_int64(self.handle, index, @intCast(value))),
            else => {
                const str: []const u8 = value;
                try check(sqlite.sqlite3_bind_text64(self.handle, index, if (str.len == 0) "" else str.ptr, str.len, sqlite.SQLITE_TRANSIENT, sqlite.SQLITE_UTF8));
            },
        }
    }

    pub fn bindBlob(self: Stmt, index: c_int, value: []const u8) Error!void {
        if (value.len == 0) return check(sqlite.sqlite3_bind_zeroblob(self.handle, index, 0));
        try check(sqlite.sqlite3_bind_blob64(self.handle, index, value.ptr, value.len, sqlite.SQLITE_TRANSIENT));
    }

    pub fn step(self: Stmt) Error!bool {
        const rc = sqlite.sqlite3_step(self.handle);
        if (rc == sqlite.SQLITE_ROW) return true;
        if (rc == sqlite.SQLITE_DONE) return false;
        try check(rc);
        return error.Database;
    }

    pub fn text(self: Stmt, index: c_int) ?[]const u8 {
        const value = sqlite.sqlite3_column_text(self.handle, index);
        if (value == null) return null;
        return value[0..@intCast(sqlite.sqlite3_column_bytes(self.handle, index))];
    }

    pub fn blob(self: Stmt, index: c_int) ?[]const u8 {
        if (sqlite.sqlite3_column_type(self.handle, index) == sqlite.SQLITE_NULL) return null;
        const value = sqlite.sqlite3_column_blob(self.handle, index) orelse return "";
        const ptr: [*]const u8 = @ptrCast(value);
        return ptr[0..@intCast(sqlite.sqlite3_column_bytes(self.handle, index))];
    }

    pub fn int(self: Stmt, index: c_int) i64 {
        return sqlite.sqlite3_column_int64(self.handle, index);
    }

    pub fn intOptional(self: Stmt, index: c_int) ?i64 {
        if (sqlite.sqlite3_column_type(self.handle, index) == sqlite.SQLITE_NULL) return null;
        return self.int(index);
    }
};
