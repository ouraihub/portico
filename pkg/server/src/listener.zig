const std = @import("std");
const base = @import("base");
const BufferPool = @import("buffer_pool.zig").BufferPool;
const RequestHandler = @import("handler.zig").RequestHandler;

const Io = std.Io;
const Options = base.Options;
const Shutdown = base.Shutdown;

pub const Server = struct {
    allocator: std.mem.Allocator,
    io: Io,
    opts: Options,
    shutdown: *Shutdown,
    handler: RequestHandler,

    listener: Io.net.Server,
    bound: Io.net.IpAddress,
    group: Io.Group = .init,
    buffers: BufferPool = .{},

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
        self.buffers.deinit(self.allocator);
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

        const buf = self.buffers.acquire(self.io, self.allocator, self.opts.buffer_bytes) catch return;
        defer self.buffers.release(self.io, self.allocator, buf);

        var arena: std.heap.ArenaAllocator = .init(self.allocator);
        defer arena.deinit();
        var sr = stream.reader(self.io, buf[0..self.opts.buffer_bytes]);
        var sw = stream.writer(self.io, buf[self.opts.buffer_bytes..]);
        var http = std.http.Server.init(&sr.interface, &sw.interface);

        var served: u16 = 0;
        while (served < self.opts.max_requests_per_connection) : (served += 1) {
            var req = http.receiveHead() catch return;
            self.handler.call(&req, arena.allocator());

            const last = served + 1 >= self.opts.max_requests_per_connection;
            if (last or !req.head.keep_alive) return;
            _ = arena.reset(.{ .retain_with_limit = 64 * 1024 });
        }
    }
};
