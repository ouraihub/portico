const std = @import("std");

pub const UserRepo = struct {
    n: u32 = 1,
    pub fn deinit(_: *UserRepo) void {}
};

pub const UserService = struct {
    repo: *UserRepo,
    pub fn init(repo: *UserRepo) !UserService {
        return .{ .repo = repo };
    }
    pub fn deinit(_: *UserService) void {}
};

fn BeanStruct(comptime Beans: []const type) type {
    var names: [Beans.len][]const u8 = undefined;
    var types: [Beans.len]type = undefined;
    for (Beans, 0..) |B, i| {
        names[i] = @typeName(B);
        types[i] = B;
    }
    return @Struct(.auto, null, &names, &types, &@splat(.{}));
}

fn Container(comptime Beans: []const type) type {
    return struct {
        const Self = @This();
        const Storage = BeanStruct(Beans);
        storage: Storage = undefined,
        built: usize = 0,

        pub fn init(self: *Self, allocator: std.mem.Allocator) !void {
            self.built = 0;
            errdefer self.deinit();
            inline for (Beans) |B| {
                @field(self.storage, @typeName(B)) = try construct(B, self, allocator);
                self.built += 1;
            }
        }

        pub fn deinit(self: *Self) void {
            if (comptime Beans.len == 0) {
                self.* = undefined;
                return;
            }
            var i = self.built;
            while (i > 0) {
                i -= 1;
                comptime var k: usize = Beans.len;
                inline while (k > 0) : (k -= 1) {
                    if (k - 1 == i) destroyBean(Beans[k - 1], self);
                }
            }
            self.built = 0;
            self.* = undefined;
        }

        pub inline fn get(self: *Self, comptime B: type) *B {
            return &@field(self.storage, @typeName(B));
        }

        fn construct(comptime B: type, self: *Self, allocator: std.mem.Allocator) !B {
            if (!@hasDecl(B, "init")) return .{};
            const F = @typeInfo(@TypeOf(B.init)).@"fn";
            var args: std.meta.ArgsTuple(@TypeOf(B.init)) = undefined;
            inline for (F.param_types, 0..) |PT, k| {
                const T = PT orelse @compileError("generic bean param unsupported");
                if (comptime T == std.mem.Allocator) {
                    args[k] = allocator;
                } else if (comptime @typeInfo(T) == .pointer) {
                    args[k] = self.get(@typeInfo(T).pointer.child);
                } else @compileError("unsupported bean param: " ++ @typeName(T));
            }
            return @call(.auto, B.init, args);
        }

        fn destroyBean(comptime B: type, self: *Self) void {
            if (@hasDecl(B, "deinit")) self.get(B).deinit();
        }
    };
}

test "bean injection passes pointer to the real storage field" {
    const C = Container(&.{ UserRepo, UserService });
    var c: C = undefined;
    try c.init(std.testing.allocator);
    defer c.deinit();
    try std.testing.expect(c.get(UserService).repo == c.get(UserRepo));
    try std.testing.expectEqual(@as(u32, 1), c.get(UserRepo).n);
}
