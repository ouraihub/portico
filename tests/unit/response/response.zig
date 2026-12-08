const std = @import("std");
const core = @import("core");
const response = @import("response");
const testing = std.testing;
const Error = response.Error;
const Status = response.Status;

test "every error maps to a status" {
    const names = @typeInfo(Error).error_set.error_names.?;
    try testing.expect(names.len > 0);
    inline for (names) |name| try testing.expect(@backingInt(response.statusOf(@field(Error, name))) >= 400);
}
test "every builtin error has a framework code" {
    for (response.builtin.entries) |e| try testing.expect(e.entry.code >= 4000 and e.entry.code < 6000);
    try testing.expectEqual(@as(u32, 4404), response.entryOf(error.NotFound).code);
    try testing.expectEqual(@as(u32, 5000), response.entryOf(error.OutOfMemory).code);
}
test "carrier keeps the HTTP status of a business error" {
    try testing.expectEqual(Status.conflict, response.statusOf(response.carrierOf(.conflict)));
    try testing.expectEqual(Status.unprocessable_entity, response.statusOf(response.carrierOf(.unprocessable_entity)));
    try testing.expectEqual(Status.internal_server_error, response.statusOf(response.carrierOf(.bad_gateway)));
}
test "specific mappings" {
    try testing.expectEqual(Status.bad_request, response.statusOf(error.BadRequest));
    try testing.expectEqual(Status.not_found, response.statusOf(error.NotFound));
    try testing.expectEqual(Status.method_not_allowed, response.statusOf(error.MethodNotAllowed));
    try testing.expectEqual(Status.payload_too_large, response.statusOf(error.PayloadTooLarge));
    try testing.expectEqual(Status.unsupported_media_type, response.statusOf(error.UnsupportedMediaType));
    try testing.expectEqual(Status.internal_server_error, response.statusOf(error.Internal));
    try testing.expectEqual(Status.internal_server_error, response.statusOf(error.OutOfMemory));
}
test "client vs server error split" {
    try testing.expect(response.isClientError(error.BadRequest));
    try testing.expect(response.isClientError(error.NotFound));
    try testing.expect(response.isClientError(error.UnprocessableEntity));
    try testing.expect(!response.isClientError(error.Internal));
    try testing.expect(!response.isClientError(error.OutOfMemory));
    try testing.expect(!response.isClientError(error.ServiceUnavailable));
}
fn renderedProblem(arena: std.mem.Allocator, entry: core.ErrorEntry, trace: []const u8, fields: []const core.FieldError, buf: []u8) ![]const u8 {
    var input: std.Io.Reader = .fixed("GET / HTTP/1.1\r\nhost: t\r\n\r\n");
    var out: std.Io.Writer.Allocating = .init(arena);
    var http = std.http.Server.init(&input, &out.writer);
    var req = try http.receiveHead();
    response.writeProblem(&req, entry, trace, fields, &.{}, buf);
    return out.written();
}
test "problem body has code, message, trace id; errors only when present" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var buf: [response.max_error_body]u8 = undefined;
    const plain = try renderedProblem(arena.allocator(), response.entryOf(error.NotFound), "abc", &.{}, &buf);
    try testing.expect(std.mem.indexOf(u8, plain, "HTTP/1.1 404") != null);
    try testing.expect(std.mem.indexOf(u8, plain, "x-trace-id: abc") != null);
    try testing.expect(std.mem.endsWith(u8, plain, "{\"code\":4404,\"message\":\"not found\",\"trace_id\":\"abc\"}"));
    const fields = [_]core.FieldError{.{ .field = "email", .message = "invalid \"email\"" }};
    const with_fields = try renderedProblem(arena.allocator(), response.entryOf(error.UnprocessableEntity), "", &fields, &buf);
    try testing.expect(std.mem.indexOf(u8, with_fields, "x-trace-id") == null);
    try testing.expect(std.mem.indexOf(u8, with_fields, "\"errors\":[{\"field\":\"email\",\"message\":\"invalid \\\"email\\\"\"}]") != null);
}
test "problem drops field errors when the buffer is too small" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var buf: [80]u8 = undefined;
    const long_message: [60]u8 = @splat('m');
    const fields = [_]core.FieldError{.{ .field = "f", .message = &long_message }};
    const out = try renderedProblem(arena.allocator(), response.entryOf(error.UnprocessableEntity), "", &fields, &buf);
    try testing.expect(std.mem.endsWith(u8, out, "{\"code\":4422,\"message\":\"unprocessable entity\",\"trace_id\":\"\"}"));
}
test "void writes no content" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse({}, &w);
    try testing.expectEqual(Status.no_content, w.status.?);
    try testing.expectEqual(@as(usize, 0), w.body.items.len);
}
test "string slice and literal both write text" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse("literal", &w);
    try testing.expectEqualStrings("literal", w.body.items);
    var w2 = response.Writer.init(testing.allocator);
    defer w2.deinit();
    const s: []const u8 = "slice";
    try response.writeResponse(s, &w2);
    try testing.expectEqualStrings("slice", w2.body.items);
}
test "Json writes application/json" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse(response.Json(struct { id: u32 }){ .value = .{ .id = 7 } }, &w);
    try testing.expectEqual(Status.ok, w.status.?);
    try testing.expectEqualStrings("application/json", w.content_type.?);
    try testing.expectEqualStrings("{\"id\":7}", w.body.items);
}
test "Created(Json) sets 201 and json body" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse(response.Created(response.Json(struct { id: u32 })){ .value = .{ .value = .{ .id = 9 } } }, &w);
    try testing.expectEqual(Status.created, w.status.?);
    try testing.expectEqualStrings("application/json", w.content_type.?);
    try testing.expectEqualStrings("{\"id\":9}", w.body.items);
}
test "nested status wrappers keep the innermost body" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse(response.Status2(.accepted, response.Status2(.ok, response.Text(.ok))){ .value = .{ .value = .{ .value = "hi" } } }, &w);
    try testing.expectEqual(Status.accepted, w.status.?);
    try testing.expectEqualStrings("hi", w.body.items);
}
test "NoContent has empty body and 204" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try response.writeResponse(response.NoContent{}, &w);
    try testing.expectEqual(Status.no_content, w.status.?);
    try testing.expectEqual(@as(usize, 0), w.body.items.len);
}

test "escaped text can be reused in HTML text and quoted attributes" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    const input = "目录 & < > \" '";
    const escaped = "目录 &amp; &lt; &gt; &quot; &#39;";
    try w.append("<p title=\"");
    try response.html.escape(&w, input);
    try w.append("\">");
    try response.html.escape(&w, input);
    try w.append("</p>");
    try testing.expectEqualStrings("<p title=\"" ++ escaped ++ "\">" ++ escaped ++ "</p>", w.bytes());
}

test "wrapping an HTML response preserves explicit status and borrows its bytes" {
    var w = response.Writer.init(testing.failing_allocator);
    defer w.deinit();
    const Html = response.html.Html(.ok);
    try response.writeResponse(response.Status2(.accepted, Html){ .value = .{ .value = "<b>ok</b>" } }, &w);
    try testing.expectEqual(Status.accepted, w.status.?);
    try testing.expectEqualStrings("<b>ok</b>", w.bytes());
}

test "a redirect literal cannot write an invalid Location" {
    var w = response.Writer.init(testing.allocator);
    defer w.deinit();
    try testing.expectError(error.BadRequest, response.writeResponse(response.SeeOther{ .location = "//elsewhere" }, &w));
    try testing.expect(w.location == null);
}

test "embedded resources borrow immutable binary data without allocating" {
    var writer = response.Writer.init(testing.failing_allocator);
    defer writer.deinit();
    const Resource = response.EmbeddedWithCache("application/octet-stream", "a\x00b", "private");
    try response.writeResponse(Resource.serve(), &writer);
    try testing.expectEqualStrings("a\x00b", writer.bytes());
    try testing.expectEqualStrings("application/octet-stream", writer.content_type.?);
    try testing.expectEqualStrings("private", writer.cache_control.?);
}
