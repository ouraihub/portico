const std = @import("std");

pub const Operation = extern struct {
    method: [*:0]const u8,
    path: [*:0]const u16,
};

/// Declare fixed JSON POST operations at compile time. Pages select only a name.
pub fn httpOperations(comptime names: []const [:0]const u8) []const Operation {
    return comptime blk: {
        @setEvalBranchQuota(100_000);
        var entries: [names.len]Operation = undefined;
        for (names, 0..) |name, i| {
            if (name.len == 0 or name.len > 64) @compileError("invalid HTTP bridge operation name");
            for (name) |c| {
                if (!std.ascii.isLower(c) and !std.ascii.isDigit(c) and c != '_')
                    @compileError("invalid HTTP bridge operation name");
            }
            for (names[0..i]) |prior| {
                if (std.mem.eql(u8, prior, name)) @compileError("duplicate HTTP bridge operation");
            }
            entries[i] = .{ .method = name.ptr, .path = std.unicode.utf8ToUtf16LeStringLiteral("/api/ipc/" ++ name) };
        }
        const table = entries;
        break :blk &table;
    };
}
