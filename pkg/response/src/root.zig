//! 响应层：错误类型、状态码映射、响应写入。
//!
//! 依赖方向：response → core → std。不认识路由与请求提取。
//!
//! 设计要点：
//! - `Error` 是框架内置错误集，经 `builtin` 错误码表映射到 (code, HTTP 状态, message)
//! - 错误响应体统一为 `core.ErrorResponse`：`{"code","message","trace_id","errors"?}`，
//!   框架错误与业务错误同一形状；不回显原文、路径或输入
//! - 写响应只有一条路径 `write`，保证「每个请求恰好写一次」

const std = @import("std");
const core = @import("core");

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

/// 框架内置错误码表（对应 BF.Core 的 `ServletResponseEnum`）。
///
/// 号段：4xxx 对应 HTTP 4xx，5xxx 对应 HTTP 5xx。业务错误码不得占用这些值，
/// 由 `core.assertUniqueCodes(builtin, ...)` 在应用组装时检查。
pub const builtin = core.ErrorCatalogOpts(Error, .{
    .BadRequest = .{ .code = 4400, .status = .bad_request, .message = "bad request" },
    .Unauthorized = .{ .code = 4401, .status = .unauthorized, .message = "unauthorized" },
    .Forbidden = .{ .code = 4403, .status = .forbidden, .message = "forbidden" },
    .NotFound = .{ .code = 4404, .status = .not_found, .message = "not found" },
    .MethodNotAllowed = .{ .code = 4405, .status = .method_not_allowed, .message = "method not allowed" },
    .Conflict = .{ .code = 4409, .status = .conflict, .message = "conflict" },
    .PayloadTooLarge = .{ .code = 4413, .status = .payload_too_large, .message = "payload too large" },
    .UnsupportedMediaType = .{ .code = 4415, .status = .unsupported_media_type, .message = "unsupported media type" },
    .UnprocessableEntity = .{ .code = 4422, .status = .unprocessable_entity, .message = "unprocessable entity" },
    .TooManyRequests = .{ .code = 4429, .status = .too_many_requests, .message = "too many requests" },
    .Internal = .{ .code = 5000, .status = .internal_server_error, .message = "internal server error" },
    .NotImplemented = .{ .code = 5001, .status = .not_implemented, .message = "not implemented" },
    .ServiceUnavailable = .{ .code = 5003, .status = .service_unavailable, .message = "service unavailable" },
    // 分配失败对外与 Internal 不可区分
    .OutOfMemory = .{ .code = 5000, .status = .internal_server_error, .message = "internal server error" },
}, .{ .is_framework = true });

pub fn entryOf(err: Error) core.ErrorEntry {
    // 完整性由 ErrorCatalog 在编译期保证
    return builtin.lookup(err).?;
}

pub fn statusOf(err: Error) Status {
    return entryOf(err).status;
}

/// 业务 HTTP 状态 → 承载错误。中间件链的错误集是固定的 `Error`，
/// 业务错误在链内以同状态的内置错误传递，详情经请求帧另行携带。
pub fn carrierOf(status: Status) Error {
    return switch (status) {
        .bad_request => error.BadRequest,
        .unauthorized => error.Unauthorized,
        .forbidden => error.Forbidden,
        .not_found => error.NotFound,
        .method_not_allowed => error.MethodNotAllowed,
        .conflict => error.Conflict,
        .payload_too_large => error.PayloadTooLarge,
        .unsupported_media_type => error.UnsupportedMediaType,
        .unprocessable_entity => error.UnprocessableEntity,
        .too_many_requests => error.TooManyRequests,
        .not_implemented => error.NotImplemented,
        .service_unavailable => error.ServiceUnavailable,
        else => error.Internal,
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

/// 错误响应体缓冲建议大小：容纳 code、message、trace id 与 `ValidationErrors.capacity` 条字段错误。
pub const max_error_body: usize = 4096;

/// 写入错误响应：`core.ErrorResponse` 的 JSON。
///
/// - `trace_id` 非空时同时写 `x-trace-id` 头，与成功响应一致
/// - `fields` 非空时输出 `errors` 数组；缓冲放不下时丢掉 `errors` 保住主体
/// - `extra` 为附加头（如 405 的 `allow`），最多 2 个
pub fn writeProblem(
    req: *std.http.Server.Request,
    entry: core.ErrorEntry,
    trace_id: []const u8,
    fields: []const core.FieldError,
    extra: []const std.http.Header,
    buf: []u8,
) void {
    const full: core.ErrorResponse = .{
        .code = entry.code,
        .message = entry.message,
        .trace_id = trace_id,
        .errors = if (fields.len > 0) fields else null,
    };
    const body = renderProblem(full, buf) orelse blk: {
        var bare = full;
        bare.errors = null;
        break :blk renderProblem(bare, buf) orelse "{}";
    };

    var headers: [4]std.http.Header = undefined;
    var n: usize = 0;
    headers[n] = .{ .name = "content-type", .value = "application/json" };
    n += 1;
    if (trace_id.len > 0) {
        headers[n] = .{ .name = "x-trace-id", .value = trace_id };
        n += 1;
    }
    for (extra[0..@min(extra.len, headers.len - n)]) |h| {
        headers[n] = h;
        n += 1;
    }

    req.respond(body, .{
        .status = entry.status,
        .keep_alive = req.head.keep_alive,
        .extra_headers = headers[0..n],
    }) catch {};
}

/// 内置错误的便捷入口。
pub fn writeError(req: *std.http.Server.Request, err: Error, trace_id: []const u8, buf: []u8) void {
    writeProblem(req, entryOf(err), trace_id, &.{}, &.{}, buf);
}

fn renderProblem(body: core.ErrorResponse, buf: []u8) ?[]const u8 {
    var w: std.Io.Writer = .fixed(buf);
    w.print("{f}", .{std.json.fmt(body, .{ .emit_null_optional_fields = false })}) catch return null;
    return w.buffered();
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
        try testing.expect(@backingInt(status) >= 400);
    }
}

test "every builtin error has a framework code" {
    for (builtin.entries) |e| {
        try testing.expect(e.entry.code >= 4000 and e.entry.code < 6000);
    }
    try testing.expectEqual(@as(u32, 4404), entryOf(error.NotFound).code);
    try testing.expectEqual(@as(u32, 5000), entryOf(error.OutOfMemory).code);
}

test "carrier keeps the HTTP status of a business error" {
    try testing.expectEqual(Status.conflict, statusOf(carrierOf(.conflict)));
    try testing.expectEqual(Status.unprocessable_entity, statusOf(carrierOf(.unprocessable_entity)));
    try testing.expectEqual(Status.internal_server_error, statusOf(carrierOf(.bad_gateway)));
}

test "specific mappings" {
    try testing.expectEqual(Status.bad_request, statusOf(error.BadRequest));
    try testing.expectEqual(Status.not_found, statusOf(error.NotFound));
    try testing.expectEqual(Status.method_not_allowed, statusOf(error.MethodNotAllowed));
    try testing.expectEqual(Status.payload_too_large, statusOf(error.PayloadTooLarge));
    try testing.expectEqual(Status.unsupported_media_type, statusOf(error.UnsupportedMediaType));
    try testing.expectEqual(Status.internal_server_error, statusOf(error.Internal));
    try testing.expectEqual(Status.internal_server_error, statusOf(error.OutOfMemory));
}

test "client vs server error split" {
    try testing.expect(isClientError(error.BadRequest));
    try testing.expect(isClientError(error.NotFound));
    try testing.expect(isClientError(error.UnprocessableEntity));
    try testing.expect(!isClientError(error.Internal));
    try testing.expect(!isClientError(error.OutOfMemory));
    try testing.expect(!isClientError(error.ServiceUnavailable));
}

fn renderedProblem(arena: std.mem.Allocator, entry: core.ErrorEntry, trace: []const u8, fields: []const core.FieldError, buf: []u8) ![]const u8 {
    var in: std.Io.Reader = .fixed("GET / HTTP/1.1\r\nhost: t\r\n\r\n");
    var out: std.Io.Writer.Allocating = .init(arena);
    var http = std.http.Server.init(&in, &out.writer);
    var req = try http.receiveHead();
    writeProblem(&req, entry, trace, fields, &.{}, buf);
    return out.written();
}

test "problem body has code, message, trace id; errors only when present" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var buf: [max_error_body]u8 = undefined;

    const plain = try renderedProblem(arena.allocator(), entryOf(error.NotFound), "abc", &.{}, &buf);
    try testing.expect(std.mem.indexOf(u8, plain, "HTTP/1.1 404") != null);
    try testing.expect(std.mem.indexOf(u8, plain, "x-trace-id: abc") != null);
    try testing.expect(std.mem.endsWith(u8, plain, "{\"code\":4404,\"message\":\"not found\",\"trace_id\":\"abc\"}"));

    const fields = [_]core.FieldError{.{ .field = "email", .message = "invalid \"email\"" }};
    const with_fields = try renderedProblem(arena.allocator(), entryOf(error.UnprocessableEntity), "", &fields, &buf);
    try testing.expect(std.mem.indexOf(u8, with_fields, "x-trace-id") == null);
    // 字段文案经 JSON 转义
    try testing.expect(std.mem.indexOf(u8, with_fields, "\"errors\":[{\"field\":\"email\",\"message\":\"invalid \\\"email\\\"\"}]") != null);
}

test "problem drops field errors when the buffer is too small" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var buf: [80]u8 = undefined;
    const long_message: [60]u8 = @splat('m');
    const fields = [_]core.FieldError{.{ .field = "f", .message = &long_message }};
    const out = try renderedProblem(arena.allocator(), entryOf(error.UnprocessableEntity), "", &fields, &buf);
    try testing.expect(std.mem.endsWith(u8, out, "{\"code\":4422,\"message\":\"unprocessable entity\",\"trace_id\":\"\"}"));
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
