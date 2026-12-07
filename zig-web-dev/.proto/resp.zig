const std = @import("std");

pub const Status = std.http.Status;

pub const Error = error{ NotFound, BadRequest, Unauthorized, Internal };

pub const Writer = struct {
    _alloc: std.mem.Allocator,
    status: Status = .ok,
    content_type: []const u8 = "text/plain; charset=utf-8",
    body: std.ArrayList(u8) = .empty,

    pub fn init(allocator: std.mem.Allocator) Writer {
        return .{ ._alloc = allocator };
    }

    pub fn deinit(self: *Writer) void {
        self.body.deinit(self._alloc);
    }

    pub fn json(self: *Writer, value: anytype) !void {
        self.content_type = "application/json";
        try self.body.print(self._alloc, "{f}", .{std.json.fmt(value, .{})});
    }
};

/// 标记：改变状态码后继续分派内层
pub fn Status2(comptime code: Status, comptime Inner: type) type {
    return struct {
        pub const status_code = code;
        pub const inner = Inner;
        value: Inner,
    };
}

pub fn Created(comptime Inner: type) type {
    return Status2(.created, Inner);
}

pub fn Json(comptime T: type) type {
    return struct {
        value: T,
        pub fn write(self: @This(), w: *Writer) !void {
            try w.json(self.value);
        }
    };
}

/// 返回值分派
pub fn writeResponse(value: anytype, w: *Writer) !void {
    const T = @TypeOf(value);
    switch (@typeInfo(T)) {
        .void => w.status = .no_content,
        .pointer => |p| {
            const S = switch (p.size) {
                .one => @TypeOf(value.*),
                .slice => T,
                else => @compileError("unsupported pointer return: " ++ @typeName(T)),
            };
            if (std.meta.Elem(S) != u8) @compileError("unsupported pointer return: " ++ @typeName(T));
            try w.body.appendSlice(w._alloc, value[0..]);
        },
        .@"struct" => {
            if (@hasDecl(T, "write")) {
                try value.write(w);
            } else if (@hasDecl(T, "status_code") and @hasField(T, "value")) {
                w.status = T.status_code;
                try writeResponse(value.value, w);
            } else {
                @compileError("unsupported struct return: " ++ @typeName(T));
            }
        },
        else => @compileError("unsupported return type: " ++ @typeName(T)),
    }
}

test "void -> 204" {
    var w: Writer = .{ ._alloc = std.testing.allocator };
    defer w.deinit();
    try writeResponse({}, &w);
    try std.testing.expectEqual(Status.no_content, w.status);
}

test "json body" {
    var w: Writer = .{ ._alloc = std.testing.allocator };
    defer w.deinit();
    try writeResponse(Json(struct { id: u32, name: []const u8 }){ .value = .{ .id = 7, .name = "x" } }, &w);
    try std.testing.expectEqualStrings("application/json", w.content_type);
    try std.testing.expectEqualStrings("{\"id\":7,\"name\":\"x\"}", w.body.items);
}

test "Created(Json(T)) sets 201 and json body" {
    var w: Writer = .{ ._alloc = std.testing.allocator };
    defer w.deinit();
    try writeResponse(Created(Json(struct { id: u32 })){ .value = .{ .value = .{ .id = 9 } } }, &w);
    try std.testing.expectEqual(Status.created, w.status);
    try std.testing.expectEqualStrings("application/json", w.content_type);
    try std.testing.expectEqualStrings("{\"id\":9}", w.body.items);
}

test "plain string" {
    var w: Writer = .{ ._alloc = std.testing.allocator };
    defer w.deinit();
    try writeResponse("hello", &w);
    try std.testing.expectEqualStrings("hello", w.body.items);
}
