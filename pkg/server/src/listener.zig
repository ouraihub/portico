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

    listener: ?Io.net.Server,
    bound: Io.net.IpAddress,
    accept_group: Io.Group = .init,
    connections: Io.Group = .init,
    buffers: BufferPool = .{},

    /// accept 循环当前是否允许接收连接。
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

    /// 停止监听，取消仍存活的连接，释放连接缓冲。
    pub fn deinit(self: *Server) void {
        self.stopAccepting();
        self.cancelConnections();
        self.buffers.deinit(self.allocator);
        self.* = undefined;
    }

    /// 停止接收并关闭 listener，不取消已接收的连接。可重复调用。
    pub fn stopAccepting(self: *Server) void {
        if (self.listener == null) return;
        self.accepting.store(false, .release);
        // 先取消并等待 accept；不能直接关闭仍在等待的 Windows socket。
        self.accept_group.cancel(self.io);
        self.listener.?.deinit(self.io);
        self.listener = null;
    }

    /// 停止接收后取消并等待剩余连接。
    pub fn cancelConnections(self: *Server) void {
        self.connections.cancel(self.io);
    }

    /// 启动后台 accept；停止监听后不可重新启动。
    pub fn start(self: *Server) !void {
        if (self.accepting.load(.acquire)) return;
        if (self.listener == null) return error.SocketNotListening;
        self.accepting.store(true, .release);
        errdefer self.accepting.store(false, .release);
        try self.accept_group.concurrent(self.io, acceptLoop, .{self});
    }

    /// 实际端口（端口传 0 时为系统分配值）。
    pub fn port(self: *const Server) u16 {
        return self.bound.getPort();
    }

    fn acceptLoop(self: *Server) void {
        while (self.accepting.load(.acquire)) {
            const stream = self.listener.?.accept(self.io) catch |err| switch (err) {
                error.Canceled => return, // stopAccepting 取消了本任务
                error.SocketNotListening => return,
                else => {
                    if (!self.accepting.load(.acquire)) return;
                    continue;
                },
            };

            if (!self.accepting.load(.acquire)) {
                stream.close(self.io);
                return;
            }
            self.shutdown.begin();
            self.connections.concurrent(self.io, serveConnection, .{ self, stream }) catch {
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
            if (self.shutdown.requested()) return;
            var req = http.receiveHead() catch return;
            if (self.shutdown.requested()) return;
            const last = served + 1 >= self.opts.max_requests_per_connection;
            if (last) req.head.keep_alive = false;
            self.handler.call(&req, arena.allocator());
            if (last or !req.head.keep_alive or self.shutdown.requested()) return;
            _ = arena.reset(.{ .retain_with_limit = 64 * 1024 });
        }
    }
};
