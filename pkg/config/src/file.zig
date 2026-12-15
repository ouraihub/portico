const std = @import("std");
const Allocator = std.mem.Allocator;
const types = @import("types.zig");
pub const Error = types.Error;
pub const Diag = types.Diag;

/// 从文件加载配置。文件不存在时只用默认值，不报错。
/// 文件诊断随 `arena` 释放，不能单独用 `gpa` 释放。
pub fn loadFromFile(comptime T: type, io: std.Io, gpa: Allocator, arena: Allocator, path: []const u8, diag: ?*Diag) Error!T {
    var value: T = undefined;
    try parseFile(T, &value, false, io, gpa, arena, path, diag);
    return value;
}

/// 只覆盖文件中显式设置的字段；文件不存在时保持原值。
/// 文件诊断的生命周期与 `loadFromFile` 相同。
pub fn overlayFromFile(comptime T: type, value: *T, io: std.Io, gpa: Allocator, arena: Allocator, path: []const u8, diag: ?*Diag) Error!void {
    try parseFile(T, value, true, io, gpa, arena, path, diag);
}

fn parseFile(comptime T: type, value: *T, comptime overlay: bool, io: std.Io, gpa: Allocator, arena: Allocator, path: []const u8, diag: ?*Diag) Error!void {
    if (diag) |out| out.* = .{};
    const source = std.Io.Dir.cwd().readFileAllocOptions(io, path, gpa, .limited(1024 * 1024), .of(u8), 0) catch |err| switch (err) {
        error.FileNotFound => {
            if (!overlay) value.* = .{};
            return;
        },
        error.OutOfMemory => return error.OutOfMemory,
        else => {
            if (diag) |out| out.* = .{ .path = try arena.dupe(u8, path), .message = "cannot read configuration file" };
            return error.InvalidConfig;
        },
    };
    defer gpa.free(source);

    var parse_diag: std.zon.parse.Diagnostics = undefined;
    const options: std.zon.parse.Options = .{
        .gpa = gpa,
        .arena = arena,
        .source = source,
        .diagnostics = &parse_diag,
    };
    if (overlay) {
        std.zon.parse.updateFromSlice(T, value, options) catch |err| return parseError(err, &parse_diag, path, arena, diag);
    } else {
        value.* = std.zon.parse.fromSlice(T, options) catch |err| return parseError(err, &parse_diag, path, arena, diag);
    }
}

fn parseError(err: error{ OutOfMemory, ParseZon }, parse_diag: *const std.zon.parse.Diagnostics, path: []const u8, arena: Allocator, diag: ?*Diag) Error {
    if (err == error.OutOfMemory) return error.OutOfMemory;
    if (diag) |out| {
        var result: Diag = .{ .path = arena.dupe(u8, path) catch return error.OutOfMemory };
        if (parse_diag.errors.len > 0) {
            const first = parse_diag.errors[0];
            result.line = @intCast(first.loc.line + 1);
            result.column = @intCast(first.loc.column + 1);
            result.message = std.fmt.allocPrint(arena, "{s}:{d}:{d}: {s}", .{ path, result.line, result.column, first.msg }) catch return error.OutOfMemory;
        }
        out.* = result;
    }
    return error.InvalidConfig;
}
