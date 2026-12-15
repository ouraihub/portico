//! ODBC 类型声明、常量、外部函数、参数绑定与结果列读取。
//! 由 mssql.zig 使用，不直接对外暴露。

const std = @import("std");
const root = @import("root.zig");
const Allocator = std.mem.Allocator;

// ── ODBC 类型 ────────────────────────────────────────────────────────

pub const SQLHANDLE = ?*anyopaque;
pub const SQLHENV = SQLHANDLE;
pub const SQLHDBC = SQLHANDLE;
pub const SQLHSTMT = SQLHANDLE;
pub const SQLSMALLINT = i16;
pub const SQLUSMALLINT = u16;
pub const SQLINTEGER = i32;
pub const SQLUINTEGER = u32;
pub const SQLLEN = i64;
pub const SQLULEN = u64;
pub const SQLRETURN = SQLSMALLINT;
pub const SQLCHAR = u8;
pub const SQLPOINTER = ?*anyopaque;

// ── 常量 ─────────────────────────────────────────────────────────────

pub const SQL_SUCCESS: SQLRETURN = 0;
pub const SQL_SUCCESS_WITH_INFO: SQLRETURN = 1;
pub const SQL_NO_DATA: SQLRETURN = 100;
pub const SQL_NULL_DATA: SQLLEN = -1;

pub const SQL_HANDLE_ENV: SQLSMALLINT = 1;
pub const SQL_HANDLE_DBC: SQLSMALLINT = 2;
pub const SQL_HANDLE_STMT: SQLSMALLINT = 3;

pub const SQL_ATTR_ODBC_VERSION: SQLINTEGER = 200;
pub const SQL_OV_3: SQLINTEGER = 3;
pub const SQL_ATTR_AUTOCOMMIT: SQLINTEGER = 102;
pub const SQL_AUTOCOMMIT_ON: SQLULEN = 1;
pub const SQL_AUTOCOMMIT_OFF: SQLULEN = 0;
pub const SQL_DRIVER_NOPROMPT: SQLUSMALLINT = 0;

pub const SQL_C_CHAR: SQLSMALLINT = 1;
pub const SQL_C_BIT: SQLSMALLINT = -7;
pub const SQL_C_SLONG: SQLSMALLINT = -16;
pub const SQL_C_SBIGINT: SQLSMALLINT = -25;
pub const SQL_C_DOUBLE: SQLSMALLINT = 8;
pub const SQL_VARCHAR: SQLSMALLINT = 12;
pub const SQL_INTEGER: SQLSMALLINT = 4;
pub const SQL_BIGINT: SQLSMALLINT = -5;
pub const SQL_FLOAT: SQLSMALLINT = 6;
pub const SQL_PARAM_INPUT: SQLSMALLINT = 1;
pub const SQL_COMMIT: SQLSMALLINT = 0;
pub const SQL_ROLLBACK: SQLSMALLINT = 1;

// ── ODBC 外部函数 ───────────────────────────────────────────────────

pub const api = struct {
    pub extern "odbc32" fn SQLAllocHandle(HandleType: SQLSMALLINT, InputHandle: SQLHANDLE, OutputHandle: *SQLHANDLE) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLFreeHandle(HandleType: SQLSMALLINT, Handle: SQLHANDLE) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLSetEnvAttr(EnvironmentHandle: SQLHENV, Attribute: SQLINTEGER, Value: ?*anyopaque, StringLength: SQLINTEGER) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLSetConnectAttr(ConnectionHandle: SQLHDBC, Attribute: SQLINTEGER, Value: ?*anyopaque, StringLength: SQLINTEGER) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLDriverConnect(hdbc: SQLHDBC, hwnd: ?*anyopaque, szConnStrIn: [*]const SQLCHAR, cchConnStrIn: SQLSMALLINT, szConnStrOut: ?[*]SQLCHAR, cchConnStrOutMax: SQLSMALLINT, pcchConnStrOut: ?*SQLSMALLINT, fDriverCompletion: SQLUSMALLINT) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLDisconnect(ConnectionHandle: SQLHDBC) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLExecDirect(StatementHandle: SQLHSTMT, StatementText: [*]const SQLCHAR, TextLength: SQLINTEGER) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLFetch(StatementHandle: SQLHSTMT) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLGetData(StatementHandle: SQLHSTMT, Col_or_Param_Num: SQLUSMALLINT, TargetType: SQLSMALLINT, TargetValue: SQLPOINTER, BufferLength: SQLLEN, StrLen_or_Ind: *SQLLEN) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLRowCount(StatementHandle: SQLHSTMT, RowCount: *SQLLEN) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLBindParameter(hstmt: SQLHSTMT, ipar: SQLUSMALLINT, fParamType: SQLSMALLINT, fCType: SQLSMALLINT, fSqlType: SQLSMALLINT, cbColDef: SQLULEN, ibScale: SQLSMALLINT, rgbValue: SQLPOINTER, cbValueMax: SQLLEN, pcbValue: *SQLLEN) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLCloseCursor(StatementHandle: SQLHSTMT) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLEndTran(HandleType: SQLSMALLINT, Handle: SQLHANDLE, CompletionType: SQLSMALLINT) callconv(.c) SQLRETURN;
    pub extern "odbc32" fn SQLGetDiagRec(HandleType: SQLSMALLINT, Handle: SQLHANDLE, RecNumber: SQLSMALLINT, Sqlstate: [*]SQLCHAR, NativeError: *SQLINTEGER, MessageText: [*]SQLCHAR, BufferLength: SQLSMALLINT, TextLength: *SQLSMALLINT) callconv(.c) SQLRETURN;
};

// ── 工具函数 ─────────────────────────────────────────────────────────

pub fn sqlOk(rc: SQLRETURN) bool {
    return rc == SQL_SUCCESS or rc == SQL_SUCCESS_WITH_INFO;
}

/// 从 ODBC 句柄提取诊断信息并输出到 stderr（仅调试用）。
pub fn logDiag(handle_type: SQLSMALLINT, handle: SQLHANDLE) void {
    var state: [6]u8 = undefined;
    var native: SQLINTEGER = 0;
    var msg: [1024]u8 = undefined;
    var msg_len: SQLSMALLINT = 0;
    var i: SQLSMALLINT = 1;
    while (i <= 5) : (i += 1) {
        const rc = api.SQLGetDiagRec(handle_type, handle, i, &state, &native, &msg, @intCast(msg.len), &msg_len);
        if (rc != SQL_SUCCESS and rc != SQL_SUCCESS_WITH_INFO) break;
        const len: usize = if (msg_len > 0) @min(@as(usize, @intCast(msg_len)), msg.len - 1) else 0;
        std.debug.print("[ODBC DIAG] state={s} native={d} msg={s}\n", .{ state[0..5], native, msg[0..len] });
    }
}

pub fn isStringLike(comptime T: type) bool {
    if (T == []const u8) return false;
    const info = @typeInfo(T);
    if (info == .pointer) {
        const child = @typeInfo(info.pointer.child);
        if (child == .array and child.array.child == u8) return true;
    }
    return false;
}

// ── 参数绑定 ─────────────────────────────────────────────────────────

pub const Error = root.SqlError;

/// ODBC 参数绑定上下文。保存参数值的稳定存储，生命周期需覆盖到 SQLExecDirect 完成。
pub fn ParamStorage(comptime Params: type) type {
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
pub fn bindAllParams(stmt: SQLHSTMT, params: anytype, storage: *ParamStorage(@TypeOf(params))) !void {
    const info = @typeInfo(@TypeOf(params)).@"struct";
    inline for (info.field_names, 0..) |name, i| {
        const idx: SQLUSMALLINT = @intCast(i + 1);
        const value = @field(params, name);
        try bindOne(stmt, idx, i, value, storage);
    }
}

pub fn bindOne(stmt: SQLHSTMT, idx: SQLUSMALLINT, comptime slot: usize, value: anytype, storage: anytype) !void {
    const T = @TypeOf(value);
    const type_info = @typeInfo(T);

    if (comptime isStringLike(T)) {
        const slice: []const u8 = if (T == []const u8) value else value[0..value.len];
        return bindOne(stmt, idx, slot, slice, storage);
    }

    if (T == []const u8) {
        storage.str_lens[slot] = @intCast(value.len);
        const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_CHAR, SQL_VARCHAR,
            @intCast(value.len), 0, @ptrCast(@constCast(value.ptr)), @intCast(value.len), &storage.str_lens[slot]);
        if (!sqlOk(rc)) return error.ServerError;
    } else if (type_info == .int or type_info == .comptime_int) {
        storage.int_bufs[slot] = @intCast(value);
        storage.int_lens[slot] = @sizeOf(i64);
        const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_SBIGINT, SQL_BIGINT,
            0, 0, @ptrCast(&storage.int_bufs[slot]), 0, &storage.int_lens[slot]);
        if (!sqlOk(rc)) return error.ServerError;
    } else if (type_info == .float or type_info == .comptime_float) {
        storage.float_bufs[slot] = @floatCast(value);
        storage.float_lens[slot] = @sizeOf(f64);
        const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_DOUBLE, SQL_FLOAT,
            0, 0, @ptrCast(&storage.float_bufs[slot]), 0, &storage.float_lens[slot]);
        if (!sqlOk(rc)) return error.ServerError;
    } else if (type_info == .bool) {
        storage.int_bufs[slot] = if (value) 1 else 0;
        storage.int_lens[slot] = @sizeOf(i32);
        const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_SLONG, SQL_INTEGER,
            0, 0, @ptrCast(&storage.int_bufs[slot]), 0, &storage.int_lens[slot]);
        if (!sqlOk(rc)) return error.ServerError;
    } else if (type_info == .optional) {
        if (value) |v| {
            try bindOne(stmt, idx, slot, v, storage);
        } else {
            storage.int_lens[slot] = SQL_NULL_DATA;
            const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_CHAR, SQL_VARCHAR,
                1, 0, null, 0, &storage.int_lens[slot]);
            if (!sqlOk(rc)) return error.ServerError;
        }
    } else if (T == root.Blob) {
        storage.str_lens[slot] = @intCast(value.bytes.len);
        const rc = api.SQLBindParameter(stmt, idx, SQL_PARAM_INPUT, SQL_C_CHAR, SQL_VARCHAR,
            @intCast(value.bytes.len), 0, @ptrCast(@constCast(value.bytes.ptr)), @intCast(value.bytes.len), &storage.str_lens[slot]);
        if (!sqlOk(rc)) return error.ServerError;
    }
}

// ── 结果读取 ─────────────────────────────────────────────────────────

pub fn readRow(comptime T: type, stmt: SQLHSTMT, arena: Allocator) Error!T {
    const info = @typeInfo(T).@"struct";
    var result: T = undefined;
    inline for (info.field_names, info.field_types, 0..) |name, field_type, i| {
        const col: SQLUSMALLINT = @intCast(i + 1);
        @field(result, name) = try readColumn(field_type, stmt, col, arena);
    }
    return result;
}

pub fn readColumn(comptime T: type, stmt: SQLHSTMT, col: SQLUSMALLINT, arena: Allocator) Error!T {
    const type_info = @typeInfo(T);
    if (T == []const u8 or T == root.Blob) {
        var buf: [4096]u8 = undefined;
        var ind: SQLLEN = 0;
        var rc = api.SQLGetData(stmt, col, SQL_C_CHAR, @ptrCast(&buf), buf.len, &ind);
        if (rc != SQL_SUCCESS and rc != SQL_SUCCESS_WITH_INFO and rc != SQL_NO_DATA)
            return error.ServerError;
        if (ind == SQL_NULL_DATA or rc == SQL_NO_DATA) {
            return if (T == root.Blob) root.Blob{ .bytes = "" } else "";
        }
        const total_known = ind >= 0 and ind != SQL_NULL_DATA;
        const first_chunk: usize = @intCast(@min(if (total_known) ind else buf.len - 1, buf.len - 1));
        if (rc == SQL_SUCCESS and total_known) {
            const copy = arena.alloc(u8, first_chunk) catch return error.OutOfMemory;
            @memcpy(copy, buf[0..first_chunk]);
            return if (T == root.Blob) root.Blob{ .bytes = copy } else copy;
        }
        var parts = std.ArrayList(u8).init(arena);
        parts.appendSlice(buf[0..first_chunk]) catch return error.OutOfMemory;
        while (true) {
            rc = api.SQLGetData(stmt, col, SQL_C_CHAR, @ptrCast(&buf), buf.len, &ind);
            if (rc == SQL_NO_DATA) break;
            if (!sqlOk(rc) and rc != SQL_SUCCESS_WITH_INFO) return error.ServerError;
            if (ind == SQL_NULL_DATA) break;
            const chunk: usize = @intCast(@min(if (ind >= 0) ind else buf.len - 1, buf.len - 1));
            parts.appendSlice(buf[0..chunk]) catch return error.OutOfMemory;
            if (rc == SQL_SUCCESS) break;
        }
        return if (T == root.Blob) root.Blob{ .bytes = parts.items } else parts.items;
    } else if (type_info == .int) {
        var val: i64 = 0;
        var ind: SQLLEN = 0;
        if (!sqlOk(api.SQLGetData(stmt, col, SQL_C_SBIGINT, @ptrCast(&val), @sizeOf(i64), &ind)))
            return error.ServerError;
        if (ind == SQL_NULL_DATA) return 0;
        return @intCast(val);
    } else if (type_info == .float) {
        var val: f64 = 0;
        var ind: SQLLEN = 0;
        if (!sqlOk(api.SQLGetData(stmt, col, SQL_C_DOUBLE, @ptrCast(&val), @sizeOf(f64), &ind)))
            return error.ServerError;
        if (ind == SQL_NULL_DATA) return 0;
        return @floatCast(val);
    } else if (type_info == .optional) {
        const child = type_info.optional.child;
        const child_info = @typeInfo(child);
        var ind: SQLLEN = 0;
        if (child == []const u8) {
            var tmp: [1]u8 = undefined;
            _ = api.SQLGetData(stmt, col, SQL_C_CHAR, @ptrCast(&tmp), 0, &ind);
            if (ind == SQL_NULL_DATA) return null;
            return try readColumn(child, stmt, col, arena);
        } else if (child_info == .int) {
            var val: i64 = 0;
            if (!sqlOk(api.SQLGetData(stmt, col, SQL_C_SBIGINT, @ptrCast(&val), @sizeOf(i64), &ind)))
                return error.ServerError;
            if (ind == SQL_NULL_DATA) return null;
            return @as(child, @intCast(val));
        } else if (child_info == .float) {
            var val: f64 = 0;
            if (!sqlOk(api.SQLGetData(stmt, col, SQL_C_DOUBLE, @ptrCast(&val), @sizeOf(f64), &ind)))
                return error.ServerError;
            if (ind == SQL_NULL_DATA) return null;
            return @as(child, @floatCast(val));
        } else if (child_info == .bool) {
            var val: u8 = 0;
            if (!sqlOk(api.SQLGetData(stmt, col, SQL_C_BIT, @ptrCast(&val), @sizeOf(u8), &ind)))
                return error.ServerError;
            if (ind == SQL_NULL_DATA) return null;
            return val != 0;
        } else {
            return try readColumn(child, stmt, col, arena);
        }
    } else {
        @compileError("unsupported column type: " ++ @typeName(T));
    }
}
