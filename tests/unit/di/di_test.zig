const std = @import("std");
const di = @import("di");
const testing = std.testing;

const Repo = struct {
    rows: u32 = 3,
    open_count: u32 = 0,
    close_count: u32 = 0,
    pub fn init() Repo {
        return .{};
    }
    pub fn deinit(self: *Repo) void {
        self.close_count += 1;
    }
};
const Service = struct {
    repo: *Repo,
    calls: u32 = 0,
    pub fn init(repo: *Repo) Service {
        return .{ .repo = repo };
    }
    pub fn count(self: *Service) u32 {
        self.calls += 1;
        return self.repo.rows;
    }
};
const Cache = struct {
    allocator: di.Allocator,
    pub fn init(allocator: di.Allocator) Cache {
        return .{ .allocator = allocator };
    }
    pub fn deinit(_: *Cache) void {}
};
const ServerCfg = struct { port: u16 = 9, name: []const u8 = "cfg" };
const Cfg = struct { server: ServerCfg = .{} };
const UsesConfig = struct {
    cfg: ServerCfg,
    pub fn init(cfg: ServerCfg) UsesConfig {
        return .{ .cfg = cfg };
    }
};

test "empty bean list" {
    const C = di.Container(&.{}, di.EmptyConfig);
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{});
    c.deinit();
    c.deinit();
    try testing.expectEqual(@as(usize, 0), c.built);
}

test "constructs beans and injects pointers, allocator, and config" {
    const C = di.Container(&.{ Repo, Service, Cache, UsesConfig }, Cfg);
    var config: Cfg = .{ .server = .{ .port = 7777 } };
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &config);
    defer c.deinit();
    try testing.expect(c.get(Service).repo == c.get(Repo));
    try testing.expect(c.get(Cache).allocator.ptr == testing.allocator.ptr);
    try testing.expectEqual(@as(u16, 7777), c.get(UsesConfig).cfg.port);
}

test "deinitializes dependent beans in reverse construction order" {
    const Trace = struct {
        var buf: [8]u8 = @splat(0);
        var n: usize = 0;
        fn push(tag: u8) void {
            if (n < buf.len) {
                buf[n] = tag;
                n += 1;
            }
        }
        fn reset() void {
            n = 0;
        }
        fn slice() []const u8 {
            return buf[0..n];
        }
    };
    const First = struct {
        pub fn deinit(_: *@This()) void {
            Trace.push('1');
        }
    };
    const Second = struct {
        first: *First,
        pub fn init(first: *First) @This() {
            return .{ .first = first };
        }
        pub fn deinit(_: *@This()) void {
            Trace.push('2');
        }
    };
    Trace.reset();
    const C = di.Container(&.{ Second, First }, di.EmptyConfig);
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{});
    c.deinit();
    c.deinit();
    try testing.expectEqual(@as(usize, 0), c.built);
    try testing.expectEqualStrings("21", Trace.slice());
}

test "get returns stable pointer and services use dependencies" {
    const C = di.Container(&.{ Repo, Service }, di.EmptyConfig);
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{});
    defer c.deinit();
    try testing.expect(c.get(Repo) == c.get(Repo));
    try testing.expectEqual(@as(u32, 3), c.get(Service).count());
    try testing.expectEqual(@as(u32, 1), c.get(Service).calls);
}

test "bean without init uses default field values" {
    const Plain = struct { value: u32 = 42 };
    const C = di.Container(&.{Plain}, di.EmptyConfig);
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{});
    defer c.deinit();
    try testing.expectEqual(@as(u32, 42), c.get(Plain).value);
}

test "constructor failure rolls back earlier beans" {
    const Owned = struct {
        allocator: di.Allocator,
        bytes: []u8,

        pub fn init(allocator: di.Allocator) !@This() {
            return .{ .allocator = allocator, .bytes = try allocator.alloc(u8, 8) };
        }

        pub fn deinit(self: *@This()) void {
            self.allocator.free(self.bytes);
        }
    };
    const Dependent = struct {
        pub fn init(owned: *Owned, allocator: di.Allocator) !@This() {
            owned.bytes[0] = 1;
            const bytes = try allocator.alloc(u8, 8);
            allocator.free(bytes);
            return .{};
        }
    };
    const C = di.Container(&.{ Owned, Dependent }, di.EmptyConfig);
    var failing = testing.FailingAllocator.init(testing.allocator, .{ .fail_index = 1 });
    var c: C = undefined;
    try testing.expectError(error.OutOfMemory, c.init(failing.allocator(), testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{}));
    c.deinit();
    c.deinit();
    try testing.expectEqual(@as(usize, 0), c.built);
}

test "independent beans are constructed in declaration order" {
    const Trace = struct {
        var next: u8 = 0;
    };
    const Bean = struct {
        fn of(comptime tag: u8) type {
            return struct {
                order: u8,
                pub fn init() @This() {
                    const order = Trace.next;
                    Trace.next += 1;
                    return .{ .order = order + tag };
                }
            };
        }
    };
    const First = Bean.of(10);
    const Second = Bean.of(20);
    const C = di.Container(&.{ First, Second }, di.EmptyConfig);
    var c: C = undefined;
    try c.init(testing.allocator, testing.io, di.Logger.init(testing.io, .debug), &di.EmptyConfig{});
    defer c.deinit();
    try testing.expectEqual(@as(u8, 10), c.get(First).order);
    try testing.expectEqual(@as(u8, 21), c.get(Second).order);
}
