const std = @import("std");
const parts = @import("parts.zig");

pub const Error = parts.Error;

/// 路径参数 `{name}`。
pub fn Path(comptime T: type) type {
    return struct {
        pub const extractor_kind = .path;
        value: T,

        pub fn extract(input: *const parts.Parts) Error!@This() {
            const info = @typeInfo(T);
            switch (info) {
                .int, .comptime_int => {
                    const raw = single(input) orelse return error.BadRequest;
                    return .{ .value = std.fmt.parseInt(T, raw, 10) catch return error.BadRequest };
                },
                .pointer => |p| {
                    if (p.size != .slice or p.child != u8) {
                        @compileError("Path(...) supports only integers, []const u8, or structs");
                    }
                    const raw = single(input) orelse return error.BadRequest;
                    return .{ .value = raw };
                },
                .@"struct" => |st| {
                    var out: T = undefined;
                    inline for (st.field_names, 0..) |name, i| {
                        const raw = find(input.params, name) orelse return error.BadRequest;
                        const FT = st.field_types[i];
                        switch (@typeInfo(FT)) {
                            .int => @field(out, name) = std.fmt.parseInt(FT, raw, 10) catch
                                return error.BadRequest,
                            .pointer => @field(out, name) = raw,
                            else => @compileError(
                                "Path struct fields must be integers or []const u8, found " ++
                                    @typeName(FT),
                            ),
                        }
                    }
                    return .{ .value = out };
                },
                else => @compileError(
                    "Path(...) supports only integers, []const u8, or structs, found " ++ @typeName(T),
                ),
            }
        }

        fn single(input: *const parts.Parts) ?[]const u8 {
            if (input.params.len != 1) return null;
            return input.params[0].value;
        }
    };
}

pub fn find(params: []const parts.Param, name: []const u8) ?[]const u8 {
    for (params) |p| {
        if (std.mem.eql(u8, p.name, name)) return p.value;
    }
    return null;
}
