const std = @import("std");
const parts = @import("parts.zig");

pub const Error = parts.Error;

/// URL 编码表单，解析到仅含字符串字段的 struct `T`。
pub fn Form(comptime T: type) type {
    comptime validateType(T);
    return struct {
        pub const extractor_kind = .form;
        pub const consumes_body = true;
        value: T,

        pub fn extract(input: *const parts.Parts) Error!@This() {
            try input.requireMediaType("application/x-www-form-urlencoded");
            const raw = try input.readBodyBounded();
            const st = @typeInfo(T).@"struct";
            var out: T = undefined;
            var seen: [st.field_names.len]bool = @splat(false);

            var it = std.mem.splitScalar(u8, raw, '&');
            while (it.next()) |pair| {
                if (pair.len == 0) continue;
                const eq = std.mem.indexOfScalar(u8, pair, '=') orelse return error.BadRequest;
                const name = try decode(input.allocator, pair[0..eq]);
                inline for (st.field_names, 0..) |field, i| {
                    if (std.mem.eql(u8, field, name)) {
                        if (seen[i]) return error.BadRequest;
                        const value = try decode(input.allocator, pair[eq + 1 ..]);
                        @field(out, field) = value;
                        seen[i] = true;
                    }
                }
            }

            inline for (st.field_names, 0..) |name, i| {
                if (!seen[i]) {
                    const FT = st.field_types[i];
                    if (comptime st.field_attrs[i].defaultValue(FT)) |default| {
                        @field(out, name) = default;
                    } else if (FT == ?[]const u8) {
                        @field(out, name) = null;
                    } else {
                        return error.BadRequest;
                    }
                }
            }
            return .{ .value = out };
        }
    };
}

fn validateType(comptime T: type) void {
    const st = switch (@typeInfo(T)) {
        .@"struct" => |s| s,
        else => @compileError("Form(...) requires a struct, found " ++ @typeName(T)),
    };
    inline for (st.field_names, st.field_types) |name, FT| {
        if (FT != []const u8 and FT != ?[]const u8) {
            @compileError("Form field '" ++ name ++ "' must be []const u8 or ?[]const u8, found " ++ @typeName(FT));
        }
    }
}

fn decode(allocator: std.mem.Allocator, encoded: []const u8) Error![]const u8 {
    if (std.mem.indexOfAny(u8, encoded, "%+") == null) {
        if (!std.unicode.utf8ValidateSlice(encoded)) return error.BadRequest;
        return encoded;
    }
    const buf = allocator.alloc(u8, encoded.len) catch return error.OutOfMemory;
    errdefer allocator.free(buf);
    var n: usize = 0;
    var i: usize = 0;
    while (i < encoded.len) : (i += 1) {
        switch (encoded[i]) {
            '+' => {
                buf[n] = ' ';
                n += 1;
            },
            '%' => {
                if (i + 2 >= encoded.len) return error.BadRequest;
                const hi = hex(encoded[i + 1]) orelse return error.BadRequest;
                const lo = hex(encoded[i + 2]) orelse return error.BadRequest;
                buf[n] = (hi << 4) | lo;
                n += 1;
                i += 2;
            },
            else => {
                buf[n] = encoded[i];
                n += 1;
            },
        }
    }
    if (!std.unicode.utf8ValidateSlice(buf[0..n])) return error.BadRequest;
    return buf[0..n];
}

fn hex(c: u8) ?u8 {
    return switch (c) {
        '0'...'9' => c - '0',
        'a'...'f' => c - 'a' + 10,
        'A'...'F' => c - 'A' + 10,
        else => null,
    };
}
