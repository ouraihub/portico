//! 响应层：错误类型、状态码映射、响应写入。
//!
//! 依赖方向：response → std。不认识路由与请求提取。
//!
//! 设计要点：
//! - `Error` 是精确错误集，每个成员映射固定状态码与稳定 code 字符串
//! - 错误响应体固定为 `{"code":"...","trace_id":"..."}`，不回显原文、路径或输入
//! - 写响应只有一条路径 `write`，保证「每个请求恰好写一次」

const std = @import("std");

pub const Status = std.http.Status;

/// handler 可返回的错误集。
///
/// 只包含 HTTP 语义上有明确含义的成员；分配失败也列在这里，
/// 因为 handler 可能分配内存，而它必须能向上传播。
pub const Error = error{
    BadRequest,
    Unauthorized,
    Forbidden,
    NotFound,
    MethodNotAllowed,
    Conflict,
    PayloadTooLarge,
    UnsupportedMediaType,
    UnprocessableEntity,
    TooManyRequests,
    Internal,
    NotImplemented,
    ServiceUnavailable,
} || std.mem.Allocator.Error;

/// 错误到状态码的映射。
pub fn statusOf(err: Error) Status {
    return switch (err) {
        error.BadRequest => .bad_request,
        error.Unauthorized => .unauthorized,
        error.Forbidden => .forbidden,
        error.NotFound => .not_found,
        error.MethodNotAllowed => .method_not_allowed,
        error.Conflict => .conflict,
        error.PayloadTooLarge => .payload_too_large,
        error.UnsupportedMediaType => .unsupported_media_type,
        error.UnprocessableEntity => .unprocessable_entity,
        error.TooManyRequests => .too_many_requests,
        error.Internal => .internal_server_error,
        error.NotImplemented => .not_implemented,
        error.ServiceUnavailable => .service_unavailable,
        error.OutOfMemory => .internal_server_error,
    };
}

/// 错误到稳定 code 字符串的映射。这是对外的契约，不要随意改动。
pub fn codeOf(err: Error) []const u8 {
    return switch (err) {
        error.BadRequest => "bad_request",
        error.Unauthorized => "unauthorized",
        error.Forbidden => "forbidden",
        error.NotFound => "not_found",
        error.MethodNotAllowed => "method_not_allowed",
        error.Conflict => "conflict",
        error.PayloadTooLarge => "payload_too_large",
        error.UnsupportedMediaType => "unsupported_media_type",
        error.UnprocessableEntity => "unprocessable_entity",
        error.TooManyRequests => "too_many_requests",
        error.Internal => "internal",
        error.NotImplemented => "not_implemented",
        error.ServiceUnavailable => "service_unavailable",
        error.OutOfMemory => "internal",
    };
}

/// 4xx 与 5xx 的划分：决定日志级别（4xx 记 info，5xx 记 err）。
pub fn isClientError(err: Error) bool {
    return switch (statusOf(err)) {
        .bad_request,
        .unauthorized,
        .forbidden,
        .not_found,
        .method_not_allowed,
        .conflict,
        .payload_too_large,
        .unsupported_media_type,
        .unprocessable_entity,
        .too_many_requests,
        => true,
        else => false,
    };
}

/// 错误响应的 JSON 体最大长度：`{"code":"unprocessable_entity","trace_id":"<32 hex>"}`
pub const max_error_body: usize = 96;

/// 写入错误响应。`buf` 至少 `max_error_body` 字节。
/// `trace_id` 可为空串（未启用 trace 时）；非空时同时写入 `x-trace-id` 头，
/// 与成功响应一致，便于按头串联日志。
pub fn writeError(
    req: *std.http.Server.Request,
    err: Error,
    trace_id: []const u8,
    buf: []u8,
) void {
    const code = codeOf(err);
    const body = std.fmt.bufPrint(buf, "{{\"code\":\"{s}\",\"trace_id\":\"{s}\"}}", .{
        code, trace_id,
    }) catch code;

    const headers = [_]std.http.Header{
        .{ .name = "content-type", .value = "application/json" },
        .{ .name = "x-trace-id", .value = trace_id },
    };
    req.respond(body, .{
        .status = statusOf(err),
        .keep_alive = req.head.keep_alive,
        .extra_headers = if (trace_id.len > 0) &headers else headers[0..1],
    }) catch {};
}

/// JSON 响应体包装。`handler` 返回它即得 `200 application/json`。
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

/// 指定状态码的响应包装。内层继续按规则分派。
pub fn Status2(comptime code: Status, comptime Inner: type) type {
    return struct {
        value: Inner,

        pub const status_code: Status = code;
        pub const inner_type = Inner;
    };
}

/// `201 Created`。
pub fn Created(comptime Inner: type) type {
    return Status2(.created, Inner);
}

/// `202 Accepted`。
pub fn Accepted(comptime Inner: type) type {
    return Status2(.accepted, Inner);
}

/// 纯文本响应包装，可指定状态码。
pub fn Text(comptime code: Status) type {
    return struct {
        pub const status_code: Status = code;
        pub const content_type = "text/plain; charset=utf-8";
        value: []const u8,

        pub fn write(self: @This(), w: *Writer) !void {
            try w.append(self.value);
        }
    };
}

/// 无正文响应。
pub const NoContent = struct {
    pub const status_code: Status = .no_content;
    pub const content_type = "";

    pub fn write(_: @This(), _: *Writer) !void {}
};

/// 响应写入器。负责累积头与正文，最后由 `finish` 一次写出发送。
pub const Writer = struct {
    allocator: std.mem.Allocator,
    body: std.ArrayList(u8) = .empty,
    /// 若非 null，覆盖外层包装的状态码。
    status: ?Status = null,
    content_type: ?[]const u8 = null,

    pub fn init(allocator: std.mem.Allocator) Writer {
        return .{ .allocator = allocator };
    }

    pub fn deinit(self: *Writer) void {
        self.body.deinit(self.allocator);
    }

    pub fn append(self: *Writer, bytes: []const u8) !void {
        try self.body.appendSlice(self.allocator, bytes);
    }

    pub fn json(self: *Writer, value: anytype) !void {
        var aw: std.Io.Writer.Allocating = .init(self.allocator);
        defer aw.deinit();
        try aw.writer.print("{f}", .{std.json.fmt(value, .{})});
        try self.append(aw.written());
    }
};

/// 按返回值类型分派写入。所有支持的返回类型都在这里收口。
pub fn writeResponse(value: anytype, w: *Writer) !void {
    const T = @TypeOf(value);
    switch (@typeInfo(T)) {
        .void => {
            w.status = .no_content;
        },
        .pointer => |p| {
            // 字面量是 *const [N:0]u8，切片是 []const u8：先归一元素类型
            const S = switch (p.size) {
                .one => @TypeOf(value.*),
                .slice => T,
                else => @compileError("unsupported response pointer: " ++ @typeName(T)),
            };
            if (std.meta.Elem(S) != u8) {
                @compileError("unsupported response pointer: " ++ @typeName(T));
            }
            try w.append(value[0..]);
        },
        .@"struct" => {
            if (@hasDecl(T, "write")) {
                // 具体响应类型：它自己的状态码/类型码优先，但不覆盖外层已定的值
                if (@hasDecl(T, "status_code")) {
                    if (w.status == null) w.status = T.status_code;
                }
                if (@hasDecl(T, "content_type")) {
                    if (w.content_type == null) w.content_type = T.content_type;
                }
                try value.write(w);
            } else if (@hasDecl(T, "status_code") and @hasField(T, "value")) {
                // 包装类型：由外向内，最外层决定状态码
                if (w.status == null) w.status = T.status_code;
                try writeResponse(value.value, w);
            } else {
                @compileError("unsupported response struct: " ++ @typeName(T));
            }
        },
        else => @compileError("unsupported response type: " ++ @typeName(T)),
    }
}

// ---------------------------------------------------------------------------

const testing = std.testing;

test "every error maps to a status" {
    // 遍历错误集全部成员，确认没有遗漏到 else 分支
    // 0.17.1：ErrorSet 是 `error_names: ?[]const [:0]const u8`
    const names = @typeInfo(Error).error_set.error_names.?;
    try testing.expect(names.len > 0);
    inline for (names) |name| {
        const err: Error = @field(Error, name);
        const status = statusOf(err);
        // 所有映射出的状态码都必须 >= 400
        try testing.expect(@intFromEnum(status) >= 400);
    }
}

test "every error maps to a non-empty stable code" {
    const names = @typeInfo(Error).error_set.error_names.?;
    inline for (names) |name| {
        const err: Error = @field(Error, name);
        const code = codeOf(err);
        try testing.expect(code.len > 0);
        // code 必须是 snake_case 且只含小写与下划线
        for (code) |c| {
            try testing.expect((c >= 'a' and c <= 'z') or c == '_');
        }
    }
}

test "specific mappings" {
    try testing.expectEqual(Status.bad_request, statusOf(error.BadRequest));
    try testing.expectEqual(Status.not_found, statusOf(error.NotFound));
    try testing.expectEqual(Status.method_not_allowed, statusOf(error.MethodNotAllowed));
    try testing.expectEqual(Status.payload_too_large, statusOf(error.PayloadTooLarge));
    try testing.expectEqual(Status.unsupported_media_type, statusOf(error.UnsupportedMediaType));
    try testing.expectEqual(Status.internal_server_error, statusOf(error.Internal));
    try testing.expectEqual(Status.internal_server_error, statusOf(error.OutOfMemory));
    try testing.expectEqualStrings("internal", codeOf(error.OutOfMemory));
}

test "client vs server error split" {
    try testing.expect(isClientError(error.BadRequest));
    try testing.expect(isClientError(error.NotFound));
    try testing.expect(isClientError(error.UnprocessableEntity));
    try testing.expect(!isClientError(error.Internal));
    try testing.expect(!isClientError(error.OutOfMemory));
    try testing.expect(!isClientError(error.ServiceUnavailable));
}

test "error body fits the buffer budget" {
    var buf: [max_error_body]u8 = undefined;
    // 最长的 code 是 unprocessable_entity (20)，加 32 位 trace id
    const body = try std.fmt.bufPrint(&buf, "{{\"code\":\"{s}\",\"trace_id\":\"{s}\"}}", .{
        codeOf(error.UnprocessableEntity),
        "0123456789abcdef0123456789abcdef",
    });
    try testing.expect(body.len <= max_error_body);
}


test "void writes no content" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse({}, &w);
    try testing.expectEqual(Status.no_content, w.status.?);
    try testing.expectEqual(@as(usize, 0), w.body.items.len);
}

test "string slice and literal both write text" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse("literal", &w);
    try testing.expectEqualStrings("literal", w.body.items);

    var w2 = Writer.init(testing.allocator);
    defer w2.deinit();
    const s: []const u8 = "slice";
    try writeResponse(s, &w2);
    try testing.expectEqualStrings("slice", w2.body.items);
}

test "Json writes application/json" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse(Json(struct { id: u32 }){ .value = .{ .id = 7 } }, &w);
    try testing.expectEqual(Status.ok, w.status.?);
    try testing.expectEqualStrings("application/json", w.content_type.?);
    try testing.expectEqualStrings("{\"id\":7}", w.body.items);
}

test "Created(Json) sets 201 and json body" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse(Created(Json(struct { id: u32 })){ .value = .{ .value = .{ .id = 9 } } }, &w);
    try testing.expectEqual(Status.created, w.status.?);
    try testing.expectEqualStrings("application/json", w.content_type.?);
    try testing.expectEqualStrings("{\"id\":9}", w.body.items);
}

test "nested status wrappers keep the innermost body" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse(Status2(.accepted, Status2(.ok, Text(.ok))){ .value = .{ .value = .{ .value = "hi" } } }, &w);
    // 最外层 Accepted 的状态码生效
    try testing.expectEqual(Status.accepted, w.status.?);
    try testing.expectEqualStrings("hi", w.body.items);
}

test "NoContent has empty body and 204" {
    var w = Writer.init(testing.allocator);
    defer w.deinit();
    try writeResponse(NoContent{}, &w);
    try testing.expectEqual(Status.no_content, w.status.?);
    try testing.expectEqual(@as(usize, 0), w.body.items.len);
}
