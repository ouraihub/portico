const std = @import("std");

/// 一个错误的对外描述。
pub const ErrorEntry = struct {
    code: u32,
    status: std.http.Status,
    message: []const u8,
};

/// 把一个模块的错误集与错误码表绑定，并在编译期校验。
pub fn ErrorCatalog(comptime E: type, comptime table: anytype) type {
    return ErrorCatalogOpts(E, table, .{});
}

pub const CatalogOptions = struct {
    is_framework: bool = false,
};

pub fn ErrorCatalogOpts(comptime E: type, comptime table: anytype, comptime opts: CatalogOptions) type {
    const names = errorNames(E);
    const Table = @TypeOf(table);

    comptime {
        for (names) |name| {
            if (!opts.is_framework and isFrameworkErrorName(name)) continue;
            if (!@hasField(Table, name)) {
                @compileError("error catalog for " ++ @typeName(E) ++ " is missing entry for `" ++ name ++ "`");
            }
            const entry = toEntry(@field(table, name));
            if (entry.code == 0) @compileError("error catalog entry `" ++ name ++ "`: code 0 is reserved for success");
            if (@backingInt(entry.status) < 400) @compileError("error catalog entry `" ++ name ++ "`: status must be 4xx or 5xx");
        }
        for (@typeInfo(Table).@"struct".field_names) |key| {
            if (!opts.is_framework and isFrameworkErrorName(key)) {
                @compileError("business error `" ++ key ++ "` shadows a framework built-in error; use a module-specific name");
            }
            var known = false;
            for (names) |name| {
                if (std.mem.eql(u8, key, name)) known = true;
            }
            if (!known) @compileError("error catalog for " ++ @typeName(E) ++ " has entry `" ++ key ++ "` that is not in the error set");
        }
    }

    return struct {
        pub const Error = E;
        pub const entries: []const Entry = blk: {
            var out: []const Entry = &.{};
            for (names) |name| {
                if (!opts.is_framework and isFrameworkErrorName(name)) continue;
                out = out ++ [_]Entry{.{ .name = name, .entry = toEntry(@field(table, name)) }};
            }
            break :blk out;
        };

        pub const Entry = struct { name: []const u8, entry: ErrorEntry };

        pub fn lookup(err: anyerror) ?ErrorEntry {
            inline for (names) |name| {
                if (!opts.is_framework and comptime isFrameworkErrorName(name)) continue;
                if (err == @field(anyerror, name)) return comptime toEntry(@field(table, name));
            }
            return null;
        }

        pub fn contains(comptime name: []const u8) bool {
            if (!opts.is_framework and isFrameworkErrorName(name)) return true;
            for (names) |n| {
                if (std.mem.eql(u8, n, name)) return true;
            }
            return false;
        }
    };
}

pub fn assertUniqueCodes(comptime Builtin: type, comptime catalogs: []const type) void {
    comptime {
        const Seen = struct { code: u32, name: []const u8 };
        var seen: []const Seen = &.{};
        for (catalogs) |C| {
            for (C.entries) |e| {
                for (Builtin.entries) |b| {
                    if (std.mem.eql(u8, b.name, e.name)) @compileError("business error `" ++ e.name ++ "` shadows a framework built-in error; use a module-specific name");
                    if (b.entry.code == e.entry.code) @compileError(std.fmt.comptimePrint("error code {d} of `{s}` collides with framework built-in `{s}`", .{ e.entry.code, e.name, b.name }));
                }
                for (seen) |s| if (s.code == e.entry.code) @compileError(std.fmt.comptimePrint("error code {d} is used by both `{s}` and `{s}`", .{ e.entry.code, s.name, e.name }));
                seen = seen ++ [_]Seen{.{ .code = e.entry.code, .name = e.name }};
            }
        }
    }
}

fn toEntry(comptime raw: anytype) ErrorEntry {
    return .{ .code = raw.code, .status = raw.status, .message = raw.message };
}
pub const framework_error_names = [_][]const u8{
    "BadRequest",          "Unauthorized",    "Forbidden", "NotFound",       "MethodNotAllowed",   "Conflict",    "PayloadTooLarge", "UnsupportedMediaType",
    "UnprocessableEntity", "TooManyRequests", "Internal",  "NotImplemented", "ServiceUnavailable", "OutOfMemory",
};

fn isFrameworkErrorName(comptime name: []const u8) bool {
    for (framework_error_names) |n| {
        if (std.mem.eql(u8, n, name)) return true;
    }
    return false;
}
fn errorNames(comptime E: type) []const [:0]const u8 {
    return switch (@typeInfo(E)) {
        .error_set => |es| es.error_names orelse @compileError("error catalog requires a concrete error set, not anyerror"),
        else => @compileError("error catalog requires an error set, found " ++ @typeName(E)),
    };
}
