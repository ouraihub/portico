const std = @import("std");
const parts = @import("parts.zig");

pub const Error = parts.Error;

/// 查询参数 `?a=1&b=x`，解码到 struct `T`。
pub fn Query(comptime T: type) type {
    return struct {
        pub const extractor_kind = .query;
        value: T,

        pub fn extract(input: *const parts.Parts) Error!@This() {
            const raw = stripQuestion(input.query_raw);
            const st = switch (@typeInfo(T)) {
                .@"struct" => |s_| s_,
                else => @compileError("Query(...) requires a struct, found " ++ @typeName(T)),
            };

            var out: T = undefined;
            inline for (st.field_names, 0..) |name, i| {
                const FT = st.field_types[i];
                const attrs = st.field_attrs[i];

                if (lookupQuery(raw, name)) |encoded| {
                    const decoded = try decodeInto(input.allocator, encoded);
                    @field(out, name) = try parseScalar(FT, decoded);
                } else if (comptime attrs.defaultValue(FT)) |d| {
                    @field(out, name) = d;
                } else if (@typeInfo(FT) == .optional) {
                    @field(out, name) = null;
                } else {
                    return error.BadRequest;
                }
            }
            return .{ .value = out };
        }
    };
}

fn stripQuestion(raw: []const u8) []const u8 {
    if (raw.len > 0 and raw[0] == '?') return raw[1..];
    return raw;
}

fn lookupQuery(raw: []const u8, key: []const u8) ?[]const u8 {
    var it = std.mem.splitScalar(u8, raw, '&');
    while (it.next()) |pair| {
        if (pair.len == 0) continue;
        const eq = std.mem.indexOfScalar(u8, pair, '=');
        const k = if (eq) |i| pair[0..i] else pair;
        if (!std.mem.eql(u8, k, key)) continue;
        return if (eq) |i| pair[i + 1 ..] else "";
    }
    return null;
}

fn decodeInto(allocator: std.mem.Allocator, encoded: []const u8) Error![]const u8 {
    if (std.mem.indexOfAny(u8, encoded, "%+") == null) return encoded;
    const buf = try allocator.alloc(u8, encoded.len);
    for (encoded, 0..) |c, i| buf[i] = if (c == '+') ' ' else c;
    return std.Uri.percentDecodeInPlace(buf);
}

fn parseScalar(comptime FT: type, raw: []const u8) Error!FT {
    switch (@typeInfo(FT)) {
        .int => return std.fmt.parseInt(FT, raw, 10) catch error.BadRequest,
        .bool => {
            if (std.mem.eql(u8, raw, "true") or std.mem.eql(u8, raw, "1")) return true;
            if (std.mem.eql(u8, raw, "false") or std.mem.eql(u8, raw, "0")) return false;
            return error.BadRequest;
        },
        .optional => |o| return try parseScalar(o.child, raw),
        .pointer => |p| {
            if (p.size != .slice or p.child != u8) {
                @compileError("Query field type not supported: " ++ @typeName(FT));
            }
            return raw;
        },
        .@"enum" => return std.meta.stringToEnum(FT, raw) orelse error.BadRequest,
        else => @compileError("Query field type not supported: " ++ @typeName(FT)),
    }
}
