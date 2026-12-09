const std = @import("std");

pub const Status = std.http.Status;

pub fn Json(comptime T: type) type {
    return struct {
        value: T,
        pub const status_code: Status = .ok;
        pub const content_type = "application/json";

        pub fn write(self: @This(), w: *Writer) !void {
            try w.json(self.value);
        }
    };
}
pub fn Status2(comptime code: Status, comptime Inner: type) type {
    return struct {
        value: Inner,
        pub const status_code: Status = code;
        pub const inner_type = Inner;
    };
}
pub fn Created(comptime Inner: type) type {
    return Status2(.created, Inner);
}
pub fn Accepted(comptime Inner: type) type {
    return Status2(.accepted, Inner);
}
pub fn Text(comptime code: Status) type {
    return struct {
        value: []const u8,
        pub const status_code: Status = code;
        pub const content_type = "text/plain; charset=utf-8";

        pub fn write(self: @This(), w: *Writer) !void {
            try w.append(self.value);
        }
    };
}
pub const NoContent = struct {
    pub const status_code: Status = .no_content;
    pub const content_type = "";

    pub fn write(_: @This(), _: *Writer) !void {}
};

pub const Writer = struct {
    allocator: std.mem.Allocator,
    body: std.ArrayList(u8) = .empty,
    /// Complete body backed by immutable bytes valid through response writing.
    borrowed_body: ?[]const u8 = null,
    status: ?Status = null,
    content_type: ?[]const u8 = null,
    /// 应用生成的重定向目标，必须存活至写完响应。
    location: ?[]const u8 = null,
    /// 应用定义的缓存策略，必须存活至写完响应。
    cache_control: ?[]const u8 = null,
    /// Additional end-to-end headers, backed by request-lifetime storage.
    extra_headers: []const std.http.Header = &.{},
    pub fn init(allocator: std.mem.Allocator) Writer {
        return .{ .allocator = allocator };
    }
    pub fn deinit(self: *Writer) void {
        self.body.deinit(self.allocator);
    }
    /// Select either buffered or borrowed output, never concatenate both.
    pub fn bytes(self: *const Writer) []const u8 {
        return self.borrowed_body orelse self.body.items;
    }
    pub fn append(self: *Writer, data: []const u8) !void {
        try self.body.appendSlice(self.allocator, data);
    }
    pub fn json(self: *Writer, value: anytype) !void {
        var aw: std.Io.Writer.Allocating = .init(self.allocator);
        defer aw.deinit();
        try aw.writer.print("{f}", .{std.json.fmt(value, .{})});
        try self.append(aw.written());
    }
};

pub fn writeResponse(value: anytype, w: *Writer) !void {
    const T = @TypeOf(value);
    switch (@typeInfo(T)) {
        .void => w.status = .no_content,
        .pointer => |p| {
            const S = switch (p.size) {
                .one => @TypeOf(value.*),
                .slice => T,
                else => @compileError("unsupported response pointer: " ++ @typeName(T)),
            };
            if (std.meta.Elem(S) != u8) @compileError("unsupported response pointer: " ++ @typeName(T));
            try w.append(value[0..]);
        },
        .@"struct" => {
            if (@hasDecl(T, "write")) {
                if (@hasDecl(T, "status_code") and w.status == null) w.status = T.status_code;
                if (@hasDecl(T, "content_type") and w.content_type == null) w.content_type = T.content_type;
                try value.write(w);
            } else if (@hasDecl(T, "status_code") and @hasField(T, "value")) {
                if (w.status == null) w.status = T.status_code;
                try writeResponse(value.value, w);
            } else @compileError("unsupported response struct: " ++ @typeName(T));
        },
        else => @compileError("unsupported response type: " ++ @typeName(T)),
    }
}
