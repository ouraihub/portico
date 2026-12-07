//! 服务器层：监听、连接、请求循环。
//!
//! 依赖方向：server → router → base → std。不依赖 app（组合根）。
//! 这一层不知道业务逻辑，只把每个请求交给注入的 handler。
const std = @import("std");
const base = @import("base");

pub const dispatch = @import("dispatch.zig");
pub const Dispatch = dispatch.Dispatch;

const Io = std.Io;
const Options = base.Options;
const Shutdown = base.Shutdown;

/// 请求处理回调：拿到已解析的请求头，自行写响应。
/// 生产路径由组合根注入 `Dispatch`；测试可注入固定响应。
pub const RequestHandler = struct {
    ptr: *anyopaque,
    call_fn: *const fn (ptr: *anyopaque, req: *std.http.Server.Request) void,

    pub fn call(self: RequestHandler, req: *std.http.Server.Request) void {
        self.call_fn(self.ptr, req);
    }

    /// 把 `Dispatch` 包成处理器。
    pub fn fromDispatch(d: *Dispatch) RequestHandler {
        return .{ .ptr = d, .call_fn = callDispatch };
    }

    fn callDispatch(ptr: *anyopaque, req: *std.http.Server.Request) void {
        const d: *Dispatch = @ptrCast(@alignCast(ptr));
        d.handle(req);
    }
};

pub const Server = struct {
    allocator: std.mem.Allocator,
    io: Io,
    opts: Options,
    shutdown: *Shutdown,
    handler: RequestHandler,

    listener: Io.net.Server,
    bound: Io.net.IpAddress,
    group: Io.Group = .init,

    /// accept 循环是否已经因关闭而退出。
    accepting: std.atomic.Value(bool) = .init(false),

    pub fn init(
        allocator: std.mem.Allocator,
        io: Io,
        opts: Options,
        shutdown: *Shutdown,
        handler: RequestHandler,
    ) !Server {
        const addr = try Io.net.IpAddress.parse(opts.host, opts.port);
        const listener = try addr.listen(io, .{ .reuse_address = true });
        return .{
            .allocator = allocator,
            .io = io,
            .opts = opts,
            .shutdown = shutdown,
            .handler = handler,
            .listener = listener,
            .bound = listener.socket.address,
        };
    }

    /// 关闭监听并等待所有任务结束。
    /// 顺序很重要：先等连接任务自然收敛（由 `Shutdown.drain` 控制超时），
    /// 再取消仍阻塞在 `accept` 上的任务，最后关 socket。
    /// **不能**用关 socket 的方式打断 accept：0.17.1 的 `netAcceptWindows`
    /// 把被取消的等待标成 `unreachable`，关闭句柄会让它直接 panic（实测）。
    pub fn deinit(self: *Server) void {
        self.stopAccepting();
        self.group.await(self.io) catch {};
        self.listener.deinit(self.io);
        self.* = undefined;
    }

    /// 停止接受新连接。可重复调用。
    /// accept 任务正阻塞在 `accept` 上，用取消把它唤醒并退出。
    pub fn stopAccepting(self: *Server) void {
        if (!self.accepting.swap(false, .acq_rel)) return;
        self.group.cancel(self.io);
    }

    /// 起 accept 循环（后台任务），立即返回。重复调用无副作用。
    pub fn start(self: *Server) !void {
        if (self.accepting.load(.acquire)) return;
        self.accepting.store(true, .release);
        try self.group.concurrent(self.io, acceptLoop, .{self});
    }

    /// 实际端口（端口传 0 时为系统分配值）。
    pub fn port(self: *const Server) u16 {
        return self.bound.getPort();
    }

    fn acceptLoop(self: *Server) void {
        while (self.accepting.load(.acquire)) {
            const stream = self.listener.accept(self.io) catch |err| switch (err) {
                error.Canceled => return, // stopAccepting 取消了本任务
                error.SocketNotListening => return,
                else => {
                    if (!self.accepting.load(.acquire)) return;
                    continue;
                },
            };

            self.shutdown.begin();
            self.group.concurrent(self.io, serveConnection, .{ self, stream }) catch {
                stream.close(self.io);
                self.shutdown.finish();
                continue;
            };
        }
    }

    fn serveConnection(self: *Server, stream: Io.net.Stream) void {
        defer {
            stream.close(self.io);
            self.shutdown.finish();
        }

        // 连接缓冲在堆上分配：并发连接用栈数组会耗尽线程栈。
        // 每连接一次分配，M7 再改成池化。
        const rbuf = self.allocator.alloc(u8, self.opts.buffer_bytes) catch return;
        defer self.allocator.free(rbuf);
        const wbuf = self.allocator.alloc(u8, self.opts.buffer_bytes) catch return;
        defer self.allocator.free(wbuf);

        var sr = stream.reader(self.io, rbuf);
        var sw = stream.writer(self.io, wbuf);
        var http = std.http.Server.init(&sr.interface, &sw.interface);

        var served: u16 = 0;
        while (served < self.opts.max_requests_per_connection) : (served += 1) {
            var req = http.receiveHead() catch return;
            self.handler.call(&req);

            const last = served + 1 >= self.opts.max_requests_per_connection;
            if (last or !req.head.keep_alive) return;
        }
    }
};

// ---------------------------------------------------------------------------

const testing = std.testing;

/// 固定响应处理器，供测试与 M0 使用。
pub const FixedHandler = struct {
    body: []const u8,
    requests: std.atomic.Value(u64) = .init(0),

    pub fn handler(self: *FixedHandler) RequestHandler {
        return .{ .ptr = self, .call_fn = call };
    }

    fn call(ptr: *anyopaque, req: *std.http.Server.Request) void {
        const self: *FixedHandler = @ptrCast(@alignCast(ptr));
        _ = self.requests.fetchAdd(1, .monotonic);
        req.respond(self.body, .{
            .keep_alive = req.head.keep_alive,
            .extra_headers = &.{
                .{ .name = "content-type", .value = "text/plain; charset=utf-8" },
            },
        }) catch {};
    }
};

fn testIo() Io.Threaded {
    return .init(testing.allocator, .{});
}

test "init binds on an ephemeral port" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();

    try testing.expect(server.port() != 0);
}

test "deinit twice via stopAccepting is safe" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    server.start() catch {};
    // 显式停两次：第二次应当无副作用
    server.stopAccepting();
    server.stopAccepting();
    server.deinit();
}

test {
    // 收集 dispatch 模块的测试
    std.testing.refAllDecls(dispatch);
}

test "serves one request end to end" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "portico ok" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const resp = try roundTrip(io, server.port(), "GET / HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    defer testing.allocator.free(resp);

    try testing.expect(std.mem.startsWith(u8, resp, "HTTP/1.1 200 OK"));
    try testing.expect(std.mem.endsWith(u8, resp, "portico ok"));
    try testing.expectEqual(@as(u64, 1), fixed.requests.load(.monotonic));
}

test "keep-alive serves two requests on one connection" {
    var threaded = testIo();
    defer threaded.deinit();
    const io = threaded.io();
    var sh = Shutdown.init(io);
    var fixed = FixedHandler{ .body = "x" };

    var server = try Server.init(testing.allocator, io, .{ .port = 0 }, &sh, fixed.handler());
    defer server.deinit();
    try server.start();

    const resp = try roundTrip(io, server.port(),
        "GET /a HTTP/1.1\r\nhost: t\r\n\r\n" ++
        "GET /b HTTP/1.1\r\nhost: t\r\nconnection: close\r\n\r\n");
    defer testing.allocator.free(resp);

    // 两个响应各出现一次状态行
    var count: usize = 0;
    var it = std.mem.splitSequence(u8, resp, "HTTP/1.1 200 OK");
    while (it.next()) |_| count += 1;
    try testing.expectEqual(@as(usize, 3), count); // 首尾各一段 + 2 个响应
    try testing.expectEqual(@as(u64, 2), fixed.requests.load(.monotonic));
}

fn roundTrip(io: Io, port: u16, request: []const u8) ![]u8 {
    const addr = try Io.net.IpAddress.parse("127.0.0.1", port);
    const cs = try addr.connect(io, .{ .mode = .stream });
    defer cs.close(io);

    var wbuf: [1024]u8 = undefined;
    var cw = cs.writer(io, &wbuf);
    try cw.interface.writeAll(request);
    try cw.interface.flush();

    var rbuf: [8192]u8 = undefined;
    var cr = cs.reader(io, &rbuf);
    return cr.interface.allocRemaining(testing.allocator, .limited(256 * 1024));
}
