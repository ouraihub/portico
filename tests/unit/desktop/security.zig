const std = @import("std");
const portico = @import("portico");
const security = @import("portico_desktop").security;
const testing = std.testing;

const host = "Host: 127.0.0.1:54321\r\n";
const origin = "Origin: http://127.0.0.1:54321\r\n";
const token = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const token_line = security.token_header ++ ": " ++ token ++ "\r\n";
const guard: security.Guard = .{ .port = 54321, .token = token.* };

fn checkRaw(raw: []const u8) !?std.http.Status {
    var reader: std.Io.Reader = .fixed(raw);
    var out: [128]u8 = undefined;
    var writer: std.Io.Writer = .fixed(&out);
    var server: std.http.Server = .init(&reader, &writer);
    const req = try server.receiveHead();
    return security.Guard.check(&guard, &req);
}

test "desktop guard validates the exact host and any origin on every request" {
    try testing.expectEqual(null, try checkRaw("GET / HTTP/1.1\r\n" ++ host ++ "\r\n"));
    try testing.expectEqual(null, try checkRaw("GET / HTTP/1.1\r\n" ++ host ++ origin ++ "\r\n"));
    try testing.expectEqual(.bad_request, try checkRaw("GET / HTTP/1.1\r\n\r\n"));
    try testing.expectEqual(.forbidden, try checkRaw("GET / HTTP/1.1\r\nHost: localhost:54321\r\n\r\n"));
    try testing.expectEqual(.forbidden, try checkRaw("GET / HTTP/1.1\r\nHost: 127.0.0.1:54320\r\n\r\n"));
    try testing.expectEqual(.forbidden, try checkRaw("GET / HTTP/1.1\r\nHost: 127.0.0.1:054321\r\n\r\n"));
    for ([_][]const u8{ "null", "https://127.0.0.1:54321", "http://127.0.0.1:54320", "http://127.0.0.1:54321/" }) |value| {
        var buf: [128]u8 = undefined;
        const raw = try std.fmt.bufPrint(&buf, "GET / HTTP/1.1\r\n" ++ host ++ "Origin: {s}\r\n\r\n", .{value});
        try testing.expectEqual(.forbidden, try checkRaw(raw));
    }
}

test "desktop guard requires a single valid token on the entire API path before routing" {
    inline for (.{ "/api", "/api?count=1", "/api/", "/api/missing", "//api//missing?count=1", "///api" }) |path| {
        const head = "GET " ++ path ++ " HTTP/1.1\r\n" ++ host;
        try testing.expectEqual(.unauthorized, try checkRaw(head ++ "\r\n"));
        try testing.expectEqual(null, try checkRaw(head ++ token_line ++ "\r\n"));
    }
    try testing.expectEqual(null, try checkRaw("POST /api/query HTTP/1.1\r\n" ++ host ++ "X-Portico-Desktop-Token: " ++ token ++ "\r\nContent-Length: 0\r\n\r\n"));
    try testing.expectEqual(null, try checkRaw("GET /api/query HTTP/1.1\r\n" ++ host ++ origin ++ token_line ++ "\r\n"));
    try testing.expectEqual(null, try checkRaw("GET /api-guide?path=/api HTTP/1.1\r\n" ++ host ++ "\r\n"));
    inline for (.{ "", "short", token[0..63] ++ "0", token ++ "," ++ token }) |value| {
        try testing.expectEqual(.unauthorized, try checkRaw("GET /api HTTP/1.1\r\n" ++ host ++ security.token_header ++ ": " ++ value ++ "\r\n\r\n"));
    }
}

test "desktop guard rejects duplicate credentials and malformed request targets" {
    try testing.expectEqual(.bad_request, try checkRaw("GET / HTTP/1.1\r\n" ++ host ++ "hOsT: 127.0.0.1:54321\r\n\r\n"));
    try testing.expectEqual(.bad_request, try checkRaw("GET / HTTP/1.1\r\n" ++ host ++ origin ++ "oRiGiN: http://127.0.0.1:54321\r\n\r\n"));
    try testing.expectEqual(.bad_request, try checkRaw("GET /api HTTP/1.1\r\n" ++ host ++ token_line ++ "X-Portico-Desktop-Token: " ++ token ++ "\r\n\r\n"));
    try testing.expectEqual(.bad_request, try checkRaw("GET / HTTP/1.1\r\n" ++ host ++ "Origin : http://example.invalid\r\n\r\n"));
    inline for (.{
        "GET http://127.0.0.1:54321/api",
        "GET api/query",
        "OPTIONS *",
        "CONNECT 127.0.0.1:54321",
        "GET /api#fragment",
        "GET /api\\query",
        "GET /%GG",
    }) |request_line| {
        try testing.expectEqual(.bad_request, try checkRaw(request_line ++ " HTTP/1.1\r\n" ++ host ++ token_line ++ "\r\n"));
    }
    try testing.expectEqual(null, try checkRaw("GET /api?name=two%20words HTTP/1.1\r\n" ++ host ++ token_line ++ "\r\n"));
}

test "desktop guard requires secure entropy and emits lowercase hexadecimal" {
    try testing.expectError(error.EntropyUnavailable, security.Guard.init(.failing, 54321));
    const generated = try security.Guard.init(testing.io, 54321);
    try testing.expectEqual(54321, generated.port);
    for (generated.token) |byte| {
        try testing.expect(std.ascii.isDigit(byte) or (byte >= 'a' and byte <= 'f'));
    }
}

test "installed desktop guard runs before raw and socket dispatch" {
    const Controller = struct {
        pub const routes = .{portico.get("/api", api)};

        fn api() portico.Text(.ok) {
            return .{ .value = "fake API result" };
        }

        fn unsupportedStatus(_: *const anyopaque, _: *const std.http.Server.Request) ?std.http.Status {
            return .@"continue";
        }
    };
    const spec: portico.Spec = .{};
    const App = portico.App(spec, portico.collectRoutes(spec, &.{Controller}));
    var fixture: portico.testing.TestApp(App) = undefined;
    try fixture.init(testing.allocator, .{ .host = "127.0.0.1" }, .{});
    defer fixture.deinit();
    const app = &fixture.app;
    const local: security.Guard = .{ .port = app.port(), .token = token.* };
    const request_guard: portico.RequestGuard = .{ .context = &local, .check = security.Guard.check };
    var rejected_buf: [128]u8 = undefined;
    const rejected = try std.fmt.bufPrint(&rejected_buf, "GET //api HTTP/1.1\r\nHost: 127.0.0.1:{d}\r\nExpect: 100-continue\r\n\r\n", .{local.port});
    var allowed_buf: [192]u8 = undefined;
    const allowed = try std.fmt.bufPrint(&allowed_buf, "GET /api HTTP/1.1\r\nHost: 127.0.0.1:{d}\r\n" ++ token_line ++ "Connection: close\r\n\r\n", .{local.port});

    const arena = fixture.arena.allocator();
    try app.setRequestGuard(.{ .context = &local, .check = Controller.unsupportedStatus });
    const raw_unsupported = try app.handleRaw(arena, allowed);
    try testing.expect(std.mem.startsWith(u8, raw_unsupported, "HTTP/1.1 403 Forbidden\r\n"));
    try app.setRequestGuard(null);
    const raw_unguarded = try app.handleRaw(arena, rejected);
    try testing.expect(std.mem.endsWith(u8, raw_unguarded, "fake API result"));
    try app.setRequestGuard(request_guard);
    const raw_rejected = try app.handleRaw(arena, rejected);
    try testing.expect(std.mem.startsWith(u8, raw_rejected, "HTTP/1.1 401 Unauthorized\r\n"));
    const raw_allowed = try app.handleRaw(arena, allowed);
    try testing.expect(std.mem.endsWith(u8, raw_allowed, "fake API result"));

    try app.start();
    defer app.stop();
    try testing.expectError(error.AlreadyStarted, app.setRequestGuard(null));
    try expectSocketStatus(app.io, local.port, rejected, "HTTP/1.1 401 Unauthorized\r\n");
    try expectSocketStatus(app.io, local.port, allowed, "HTTP/1.1 200 OK\r\n");
}

fn expectSocketStatus(io: std.Io, port: u16, request: []const u8, status_line: []const u8) !void {
    const addr = try std.Io.net.IpAddress.parse("127.0.0.1", port);
    const stream = try addr.connect(io, .{ .mode = .stream });
    defer stream.close(io);
    var out: [256]u8 = undefined;
    var writer = stream.writer(io, &out);
    try writer.interface.writeAll(request);
    try writer.interface.flush();
    var in: [512]u8 = undefined;
    var reader = stream.reader(io, &in);
    try testing.expectEqualStrings(status_line, try reader.interface.peek(status_line.len));
}
