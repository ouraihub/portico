const std = @import("std");
const Allocator = std.mem.Allocator;
const types = @import("types.zig");
pub const Error = types.Error;
pub const Diag = types.Diag;

/// 从文件加载配置。文件不存在时只用默认值，不报错。
pub fn loadFromFile(comptime T: type, io: std.Io, gpa: Allocator, arena: Allocator, path: []const u8, diag: ?*Diag) Error!T {
    const source = std.Io.Dir.cwd().readFileAllocOptions(io, path, gpa, .limited(1024 * 1024), .of(u8), 0) catch |err| switch (err) {
        error.FileNotFound => return .{},
        else => return error.InvalidConfig,
    };
    defer gpa.free(source);

    var parse_diag: std.zon.parse.Diagnostics = undefined;
    return std.zon.parse.fromSlice(T, .{
        .gpa = gpa,
        .arena = arena,
        .source = source,
        .diagnostics = &parse_diag,
    }) catch {
        if (diag) |d| fillDiag(&parse_diag, path, gpa, d);
        return error.InvalidConfig;
    };
}

fn fillDiag(parse_diag: *const std.zon.parse.Diagnostics, path: []const u8, gpa: Allocator, out: *Diag) void {
    out.* = .{ .path = path };
    if (parse_diag.errors.len == 0) return;
    const first = parse_diag.errors[0];
    out.line = @intCast(first.loc.line + 1);
    out.column = @intCast(first.loc.column + 1);
    out.message = std.fmt.allocPrint(gpa, "{s}:{d}:{d}: {s}", .{ path, out.line, out.column, first.msg }) catch first.msg;
}
