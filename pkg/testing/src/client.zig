const std = @import("std");
const request = @import("request.zig");
const response = @import("response.zig");

pub fn Client(comptime App: type) type {
    return struct {
        const Self = @This();
        allocator: std.mem.Allocator,
        app: *App,

        pub fn init(allocator: std.mem.Allocator, app: *App) Self {
            return .{ .allocator = allocator, .app = app };
        }
        pub fn get(self: *Self, path: []const u8) !response.Response {
            return self.send(.{ .path = path });
        }
        pub fn post(self: *Self, path: []const u8, body: []const u8) !response.Response {
            return self.send(.{ .method = .POST, .path = path, .body = body, .headers = &.{.{ "content-type", "application/json" }} });
        }
        pub fn put(self: *Self, path: []const u8, body: []const u8) !response.Response {
            return self.send(.{ .method = .PUT, .path = path, .body = body, .headers = &.{.{ "content-type", "application/json" }} });
        }
        pub fn delete(self: *Self, path: []const u8) !response.Response {
            return self.send(.{ .method = .DELETE, .path = path });
        }

        pub fn send(self: *Self, req: request.Request) !response.Response {
            var arena: std.heap.ArenaAllocator = .init(self.allocator);
            defer arena.deinit();
            const raw = try request.build(arena.allocator(), req);
            const response_bytes = try self.app.handleRaw(arena.allocator(), raw);
            return response.parse(self.allocator, response_bytes);
        }
    };
}
