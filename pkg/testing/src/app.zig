const std = @import("std");
const base = @import("base");
const client_mod = @import("client.zig");

pub fn TestApp(comptime App: type) type {
    return struct {
        const Self = @This();
        threaded: std.Io.Threaded,
        environ_map: std.process.Environ.Map,
        arena: std.heap.ArenaAllocator,
        app: App,
        client: client_mod.Client(App),

        pub fn init(self: *Self, gpa: std.mem.Allocator, opts: base.Options, cfg: App.Config) !void {
            self.threaded = .init(gpa, .{});
            errdefer self.threaded.deinit();
            self.environ_map = .init(gpa);
            errdefer self.environ_map.deinit();
            self.arena = .init(gpa);
            errdefer self.arena.deinit();
            var server_opts = opts;
            server_opts.port = 0;
            self.app = try App.initWith(self.proc(gpa), server_opts, cfg);
            self.client = client_mod.Client(App).init(gpa, &self.app);
        }

        pub fn deinit(self: *Self) void {
            self.app.deinit();
            self.arena.deinit();
            self.environ_map.deinit();
            self.threaded.deinit();
            self.* = undefined;
        }

        fn proc(self: *Self, gpa: std.mem.Allocator) std.process.Init {
            return .{ .gpa = gpa, .arena = &self.arena, .io = self.threaded.io(), .environ_map = &self.environ_map, .preopens = .empty, .minimal = undefined };
        }
    };
}
