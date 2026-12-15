const std = @import("std");
const portico = @import("portico");
const testing = std.testing;
const form_headers: []const [2][]const u8 = &.{.{ "content-type", "application/x-www-form-urlencoded" }};
const chunk_headers: []const [2][]const u8 = &.{ form_headers[0], .{ "transfer-encoding", "chunked" } };

const Controller = struct {
    pub const routes = .{
        portico.get("/preview", preview),
        portico.get("/empty", empty),
        portico.post("/choose", choose),
        portico.post("/check-redirect", redirect),
        portico.get("/theme.css", portico.Embedded("text/css", "body{}\n").serve),
        portico.get("/app.js", portico.Embedded("text/javascript", "export {};\n").serve),
        portico.get("/bytes", portico.EmbeddedWithCache("application/octet-stream", "a\x00b", "private").serve),
        portico.get("/headers", customHeaders),
        portico.post("/preview/{id}", submitPreview),
        portico.patch("/preview/{article_id}", editPreview),
    };

    fn preview() portico.Html(.ok) {
        return .{ .value = "<p>目录 &amp; 内容</p>" };
    }
    fn empty() portico.Html(.conflict) {
        return .{ .value = "" };
    }
    fn choose(form: portico.Form(struct { choice: []const u8 })) !portico.SeeOther {
        if (!std.mem.eql(u8, form.value.choice, "a")) return error.BadRequest;
        return portico.SeeOther.init("/preview?a=1#top");
    }
    fn redirect(form: portico.Form(struct { target: []const u8 })) !portico.SeeOther {
        return portico.SeeOther.init(form.value.target);
    }
    fn submitPreview(id: portico.Path([]const u8), origin: portico.Header("origin"), body: portico.Json(struct { title: []const u8 })) portico.Error!portico.Html(.ok) {
        if (!std.mem.eql(u8, id.value, "article-17")) return error.NotFound;
        if (!std.mem.eql(u8, origin.value orelse "", "http://localhost")) return error.Forbidden;
        return .{ .value = body.value.title };
    }
    fn editPreview(id: portico.Path([]const u8)) portico.Html(.ok) {
        return .{ .value = id.value };
    }
    fn customHeaders() struct {
        pub fn write(_: @This(), writer: *portico.ResponseWriter) !void {
            writer.extra_headers = &.{
                .{ .name = "set-cookie", .value = "sample=1; HttpOnly" },
                .{ .name = "content-disposition", .value = "attachment" },
            };
            writer.status = .no_content;
        }
    } {
        return .{};
    }
};
const spec: portico.Spec = .{ .middleware = &.{portico.mw.TraceId}, .request_logging = true };
const App = portico.App(spec, portico.collectRoutes(spec, &.{Controller}));

test "request logs correlate with HTTP errors and omit values from the request" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    var captured = portico.log.CapturingSink.init(testing.allocator);
    defer captured.deinit();
    app.app.withLogSink(captured.sink());

    var read = try app.client.get("/preview?secret=query-secret");
    defer read.deinit();
    try testing.expectEqual(@as(u16, 200), read.status);
    try testing.expectEqual(@as(usize, 0), captured.text().len);

    var failed = try app.client.send(.{
        .method = .POST,
        .path = "/preview/private-id?secret=query-secret",
        .headers = &.{ .{ "content-type", "application/json" }, .{ "cookie", "session=cookie-secret" } },
        .body = "{\"title\":\"body-secret\"}",
    });
    defer failed.deinit();
    try testing.expectEqual(@as(u16, 404), failed.status);
    const trace = failed.header("x-trace-id").?;
    try testing.expect(portico.log.TraceId.parse(trace) != null);
    const problem = try std.json.parseFromSlice(std.json.Value, testing.allocator, failed.body, .{});
    defer problem.deinit();
    try testing.expectEqualStrings(trace, problem.value.object.get("trace_id").?.string);
    const row = try std.json.parseFromSlice(std.json.Value, testing.allocator, captured.text(), .{});
    defer row.deinit();
    try testing.expectEqualStrings(trace, row.value.object.get("trace").?.string);
    try testing.expectEqualStrings("/preview/{id}", row.value.object.get("route").?.string);
    try testing.expectEqualStrings("NotFound", row.value.object.get("error_name").?.string);
    try testing.expectEqual(@as(i64, 404), row.value.object.get("status").?.integer);
    for ([_][]const u8{ "private-id", "query-secret", "cookie-secret", "body-secret" }) |value| {
        try testing.expect(std.mem.indexOf(u8, captured.text(), value) == null);
    }
}

fn expectReply(res: portico.testing.Response, status: u16, content_type: []const u8, body: []const u8) !void {
    try testing.expectEqual(status, res.status);
    try testing.expectEqualStrings(content_type, res.header("content-type") orelse "");
    try testing.expectEqualStrings(body, res.body);
}

test "public HTML and registered resources keep their media types and bytes" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    const Case = struct { path: []const u8, status: u16 = 200, mime: []const u8, body: []const u8, cache: ?[]const u8 = null };
    for ([_]Case{
        .{ .path = "/preview", .mime = "text/html; charset=utf-8", .body = "<p>目录 &amp; 内容</p>" },
        .{ .path = "/empty", .status = 409, .mime = "text/html; charset=utf-8", .body = "" },
        .{ .path = "/theme.css", .mime = "text/css", .body = "body{}\n", .cache = "no-cache" },
        .{ .path = "/app.js", .mime = "text/javascript", .body = "export {};\n", .cache = "no-cache" },
        .{ .path = "/bytes", .mime = "application/octet-stream", .body = "a\x00b", .cache = "private" },
    }) |case| {
        var result = try app.client.get(case.path);
        defer result.deinit();
        try expectReply(result, case.status, case.mime, case.body);
        if (case.cache) |cache| try testing.expectEqualStrings(cache, result.header("cache-control").?);
    }
    var missing = try app.client.get("/missing.css");
    defer missing.deinit();
    try testing.expectEqual(@as(u16, 404), missing.status);
}

test "post returns an empty 303 with trace and rejects invalid redirect destinations" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    var result = try app.client.send(.{ .method = .POST, .path = "/choose", .headers = form_headers, .body = "choice=a" });
    defer result.deinit();
    try testing.expectEqual(@as(u16, 303), result.status);
    try testing.expectEqualStrings("", result.body);
    try testing.expectEqualStrings("/preview?a=1#top", result.header("location").?);
    try testing.expectEqual(@as(usize, 32), result.header("x-trace-id").?.len);
    var next = try app.client.get("/preview?a=1");
    defer next.deinit();
    try testing.expectEqual(@as(u16, 200), next.status);
    for ([_][]const u8{
        "target=",                   "target=%2F%2Foutside.test", "target=https%3A%2F%2Foutside.test",
        "target=%2F%5Coutside.test", "target=%2Fok%0D%0A",        "target=%2F%09outside.test",
        "target=%2F%20outside.test",
    }) |body| {
        var invalid = try app.client.send(.{
            .method = .POST,
            .path = "/check-redirect",
            .headers = form_headers,
            .body = body,
        });
        defer invalid.deinit();
        try testing.expectEqual(@as(u16, 400), invalid.status);
        try testing.expect(invalid.header("location") == null);
    }
}

test "chunked form accounting uses decoded HTTP body length, not declared length" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{ .body_limit = 9 }, .{});
    defer app.deinit();
    const Case = struct { body: []const u8, status: u16 };
    for ([_]Case{
        .{ .body = "8\r\nchoice=a\r\n0\r\n\r\n", .status = 303 },
        .{ .body = "8\r\nchoice=a\r\n1\r\n&\r\n0\r\n\r\n", .status = 303 },
        .{ .body = "8\r\nchoice=a\r\n2\r\n&&\r\n0\r\n\r\n", .status = 413 },
    }) |case| {
        var res = try app.client.send(.{
            .method = .POST,
            .path = "/choose",
            .headers = chunk_headers,
            .body = case.body,
            .auto_content_length = false,
        });
        defer res.deinit();
        try testing.expectEqual(case.status, res.status);
    }
}

test "custom response headers survive an empty response" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    var result = try app.client.get("/headers");
    defer result.deinit();
    try testing.expectEqual(@as(u16, 204), result.status);
    try testing.expectEqualStrings("sample=1; HttpOnly", result.header("set-cookie").?);
    try testing.expectEqualStrings("attachment", result.header("content-disposition").?);
    try testing.expectEqualStrings("", result.body);
}

test "large JSON keeps the route parameter and origin available in the handler" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    const prefix = "{\"title\":\"saved\"}";
    var body: [128 * 1024]u8 = @splat(' ');
    @memcpy(body[0..prefix.len], prefix);
    var result = try app.client.send(.{
        .method = .POST,
        .path = "/preview/article-17",
        .headers = &.{ .{ "content-type", "application/json" }, .{ "origin", "http://localhost" } },
        .body = &body,
    });
    defer result.deinit();
    try expectReply(result, 200, "text/html; charset=utf-8", "saved");
}

test "same-shaped routes dispatch the selected handler and build Allow" {
    var app: portico.testing.TestApp(App) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    var updated = try app.client.send(.{ .method = .PATCH, .path = "/preview/article-17" });
    defer updated.deinit();
    try expectReply(updated, 200, "text/html; charset=utf-8", "article-17");
    var rejected = try app.client.send(.{ .method = .PUT, .path = "/preview/article-17" });
    defer rejected.deinit();
    try testing.expectEqual(@as(u16, 405), rejected.status);
    try testing.expectEqualStrings("POST, PATCH", rejected.header("allow").?);
}

const PipelineBean = struct {
    calls: usize = 0,
    logger: portico.log.Logger,

    pub fn init(logger: portico.log.Logger) PipelineBean {
        logger.info("test.bean.init", .{});
        return .{ .logger = logger };
    }
};

const PipelineController = struct {
    pub const routes = .{
        portico.get("/ok", ok),
        portico.get("/after", ok),
        portico.get("/twice", ok),
        portico.post("/denied", ok),
        portico.get("/failure", fail),
    };

    fn ok(bean: *PipelineBean) portico.Html(.ok) {
        bean.calls += 1;
        bean.logger.info("test.bean.handled", .{});
        return .{ .value = "handled" };
    }

    fn fail() portico.Error!void {
        return error.Conflict;
    }
};

const PipelineMiddleware = struct {
    pub fn around(ctx: *portico.mw.Context, next: portico.mw.Next) portico.Error!void {
        if (std.mem.eql(u8, ctx.template, "/denied")) return error.Forbidden;
        try next(ctx);
        if (std.mem.eql(u8, ctx.template, "/after")) return error.Internal;
        if (std.mem.eql(u8, ctx.template, "/twice")) try next(ctx);
    }
};

const pipeline_spec: portico.Spec = .{
    .beans = &.{PipelineBean},
    .middleware = &.{PipelineMiddleware},
    .request_logging = true,
};
const PipelineApp = portico.App(pipeline_spec, portico.collectRoutes(pipeline_spec, &.{PipelineController}));

test "middleware sends one final response and executes the handler once" {
    var app: portico.testing.TestApp(PipelineApp) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    const Case = struct { request: []const u8, status: []const u8 };
    for ([_]Case{
        .{ .request = "POST /denied HTTP/1.1\r\nhost: t\r\nexpect: 100-continue\r\ncontent-length: 5\r\n\r\n", .status = "403" },
        .{ .request = "GET /failure HTTP/1.1\r\nhost: t\r\n\r\n", .status = "409" },
        .{ .request = "GET /after HTTP/1.1\r\nhost: t\r\n\r\n", .status = "200" },
        .{ .request = "GET /twice HTTP/1.1\r\nhost: t\r\n\r\n", .status = "200" },
    }) |case| {
        const raw = try app.app.handleRaw(arena.allocator(), case.request);
        try testing.expectEqualStrings(case.status, raw[9..12]);
        try testing.expectEqual(@as(usize, 1), std.mem.count(u8, raw, "HTTP/1.1 "));
    }
    try testing.expectEqual(@as(usize, 2), app.app.container().get(PipelineBean).calls);
}

test "post-response middleware error preserves the next response boundary on loopback" {
    var app: portico.testing.TestApp(PipelineApp) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    try app.app.start();
    const io = app.threaded.io();
    const addr = try std.Io.net.IpAddress.parse("127.0.0.1", app.app.port());
    const stream = try addr.connect(io, .{ .mode = .stream });
    defer stream.close(io);
    var write_buf: [512]u8 = undefined;
    var writer = stream.writer(io, &write_buf);
    try writer.interface.writeAll("GET /after HTTP/1.1\r\nhost: t\r\n\r\n" ++
        "GET /failure HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    try writer.interface.flush();
    var read_buf: [512]u8 = undefined;
    var reader = stream.reader(io, &read_buf);
    const raw = try reader.interface.allocRemaining(testing.allocator, .limited(4096));
    defer testing.allocator.free(raw);
    try testing.expectEqual(@as(usize, 2), std.mem.count(u8, raw, "HTTP/1.1 "));
    try testing.expect(std.mem.startsWith(u8, raw, "HTTP/1.1 200 "));
    try testing.expect(std.mem.find(u8, raw, "\r\n\r\nhandledHTTP/1.1 409 ") != null);
}

test "response write failure closes the connection and logs no completed response" {
    var captured = portico.log.CapturingSink.init(testing.allocator);
    defer captured.deinit();
    var app: portico.testing.TestApp(PipelineApp) = undefined;
    try app.init(testing.allocator, .{}, .{});
    defer app.deinit();
    app.app.withLogSink(captured.sink());
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();

    for ([_][]const u8{ "/ok", "/failure" }) |path| {
        const request = try std.fmt.allocPrint(arena.allocator(), "GET {s} HTTP/1.1\r\nhost: t\r\n\r\n", .{path});
        var input: std.Io.Reader = .fixed(request);
        var output: std.Io.Writer = .failing;
        var http = std.http.Server.init(&input, &output);
        var req = try http.receiveHead();
        app.app.state.dispatch_obj.handle(&req, arena.allocator());
        try testing.expect(!req.head.keep_alive);
    }
    const text = captured.text();
    try testing.expectEqual(@as(usize, 2), std.mem.count(u8, text, "http.response.write_failed"));
    try testing.expect(std.mem.find(u8, text, "http.request.completed") == null);
}

test "configured logger reaches Bean initialization, App and requests with a shared level" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var environ = std.process.Environ.Map.init(testing.allocator);
    defer environ.deinit();
    const proc: std.process.Init = .{
        .gpa = testing.allocator,
        .arena = &arena,
        .io = io,
        .environ_map = &environ,
        .preopens = .empty,
        .minimal = undefined,
    };
    var captured = portico.log.CapturingSink.init(testing.allocator);
    defer captured.deinit();
    var level = portico.log.LevelControl.init(.debug);
    const logger = portico.log.Logger.init(io, .debug).withSink(captured.sink()).withLevelControl(&level);
    var app = try PipelineApp.initWithLogger(proc, .{ .port = 0 }, .{}, logger);
    defer app.deinit();
    try app.start();
    const request = "GET /after HTTP/1.1\r\nhost: t\r\n\r\n";
    _ = try app.handleRaw(arena.allocator(), request);
    level.set(.warn);
    _ = try app.handleRaw(arena.allocator(), request);
    app.stop();

    const text = captured.text();
    for ([_][]const u8{ "test.bean.init", "server.listen.start", "test.bean.handled", "http.request.completed" }) |event| {
        try testing.expectEqual(@as(usize, 1), std.mem.count(u8, text, event));
    }
    try testing.expectEqual(@as(usize, 2), std.mem.count(u8, text, "http.middleware.after_response_failed"));
    try testing.expect(std.mem.find(u8, text, "server.listen.stop") == null);
    try testing.expect(std.mem.find(u8, text, "\"status\":500") == null);
}
