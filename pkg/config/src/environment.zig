const std = @import("std");
const Allocator = std.mem.Allocator;
const types = @import("types.zig");
pub const Error = types.Error;

pub fn envKey(comptime prefix: []const u8, comptime section: []const u8, comptime field: []const u8) []const u8 {
    const sep = if (prefix.len > 0 and prefix[prefix.len - 1] == '_') "" else "_";
    const Key = struct {
        const joined = prefix ++ sep ++ section ++ "_" ++ field;
        const upper = blk: {
            var out: [joined.len]u8 = undefined;
            for (joined, 0..) |c, i| out[i] = std.ascii.toUpper(c);
            break :blk out;
        };
        const Storage = struct {
            var bytes: [upper.len]u8 = upper;
        };
    };
    return &Key.Storage.bytes;
}

pub fn isSensitiveField(comptime name: []const u8) bool {
    comptime {
        const suffixes = [_][]const u8{ "secret", "password", "token", "key" };
        for (suffixes) |s| if (std.mem.endsWith(u8, name, s)) return true;
    }
    return false;
}

pub fn findSecretInConfig(comptime T: type, config: T) ?[]const u8 {
    const info = @typeInfo(T);
    if (info != .@"struct") return null;
    inline for (info.@"struct".field_names, 0..) |section_name, si| {
        const Section = info.@"struct".field_types[si];
        if (@typeInfo(Section) != .@"struct") continue;
        inline for (@typeInfo(Section).@"struct".field_names) |field_name| {
            if (!comptime isSensitiveField(field_name)) continue;
            const value = @field(@field(config, section_name), field_name);
            if (@TypeOf(value) == []const u8 and value.len > 0) return comptime section_name ++ "." ++ field_name;
        }
    }
    return null;
}

pub fn processArgs(args: std.process.Args, arena: Allocator) ![]const []const u8 {
    const raw = try args.toSlice(arena);
    const out = try arena.alloc([]const u8, raw.len);
    for (raw, out) |r, *o| o.* = r;
    return out;
}

/// 查找环境变量。前缀可在运行期指定，与 envKey 使用同样的命名规则。
pub fn lookupEnv(environ: std.process.Environ.Map, prefix: []const u8, suffix: []const u8) Error!?[]const u8 {
    const sep = if (std.mem.endsWith(u8, prefix, "_")) "" else "_";
    var stack: [128]u8 = undefined;
    const len = prefix.len + sep.len + suffix.len;
    const buf = if (len <= stack.len) stack[0..len] else try environ.allocator.alloc(u8, len);
    defer if (len > stack.len) environ.allocator.free(buf);
    _ = std.fmt.bufPrint(buf, "{s}{s}{s}", .{ prefix, sep, suffix }) catch unreachable;
    for (buf) |*c| c.* = std.ascii.toUpper(c.*);
    return environ.get(buf);
}

pub fn applyEnv(comptime T: type, config: *T, environ: std.process.Environ.Map, prefix: []const u8) Error!void {
    const info = @typeInfo(T);
    if (info != .@"struct") @compileError("config type must be a struct");
    inline for (info.@"struct".field_names, 0..) |section_name, si| {
        const Section = info.@"struct".field_types[si];
        const section_info = @typeInfo(Section);
        if (section_info != .@"struct") continue;
        inline for (section_info.@"struct".field_names, 0..) |field_name, fi| {
            if (try lookupEnv(environ, prefix, section_name ++ "_" ++ field_name)) |raw| {
                const FT = section_info.@"struct".field_types[fi];
                @field(@field(config.*, section_name), field_name) = try parseValue(FT, raw);
            }
        }
    }
}

pub fn parseValue(comptime T: type, raw: []const u8) Error!T {
    return switch (@typeInfo(T)) {
        .int => std.fmt.parseInt(T, raw, 10) catch error.InvalidValue,
        .float => std.fmt.parseFloat(T, raw) catch error.InvalidValue,
        .bool => blk: {
            if (std.mem.eql(u8, raw, "true") or std.mem.eql(u8, raw, "1")) break :blk true;
            if (std.mem.eql(u8, raw, "false") or std.mem.eql(u8, raw, "0")) break :blk false;
            break :blk error.InvalidValue;
        },
        .@"enum" => std.meta.stringToEnum(T, raw) orelse error.InvalidValue,
        .pointer => |p| blk: {
            if (p.size != .slice or p.child != u8) @compileError("config field type not supported: " ++ @typeName(T));
            break :blk raw;
        },
        else => @compileError("config field type not supported: " ++ @typeName(T)),
    };
}
