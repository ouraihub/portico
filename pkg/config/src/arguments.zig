const std = @import("std");
const types = @import("types.zig");
pub const Error = types.Error;
pub const Diag = types.Diag;
const parseValue = @import("environment.zig").parseValue;

pub fn applyArgs(comptime T: type, config: *T, args: []const []const u8, diag: ?*Diag) Error!void {
    for (args) |arg| {
        if (!std.mem.startsWith(u8, arg, "--")) continue;
        const body = arg[2..];
        const eq = std.mem.indexOfScalar(u8, body, '=') orelse continue;
        const key = body[0..eq];
        const raw = body[eq + 1 ..];
        const dot = std.mem.indexOfScalar(u8, key, '.') orelse continue;
        const section_name = key[0..dot];
        const field_name = key[dot + 1 ..];
        if (!try assignField(T, config, section_name, field_name, raw)) {
            if (diag) |d| d.* = .{ .message = arg };
            return error.InvalidConfig;
        }
    }
}

fn assignField(comptime T: type, config: *T, section_name: []const u8, field_name: []const u8, raw: []const u8) Error!bool {
    const info = @typeInfo(T);
    if (info != .@"struct") return false;
    inline for (info.@"struct".field_names, 0..) |name, si| {
        if (std.mem.eql(u8, name, section_name)) {
            const Section = info.@"struct".field_types[si];
            if (@typeInfo(Section) != .@"struct") return false;
            inline for (@typeInfo(Section).@"struct".field_names, 0..) |fname, fi| {
                if (std.mem.eql(u8, fname, field_name)) {
                    const FT = @typeInfo(Section).@"struct".field_types[fi];
                    @field(@field(config.*, name), fname) = try parseValue(FT, raw);
                    return true;
                }
            }
            return false;
        }
    }
    return false;
}
