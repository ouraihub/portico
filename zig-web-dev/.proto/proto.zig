const std = @import("std");

const Method = std.http.Method;

/// 路由声明：返回 type，handler 保持 comptime 已知，便于按参数类型生成调用代码。
fn get(comptime path: []const u8, comptime handler: anytype) type {
    return struct {
        pub const method: Method = .GET;
        pub const route_path = path;
        pub const handler_fn = handler;
    };
}

fn Path(comptime T: type) type {
    return struct {
        pub const extractor_kind = .path;
        value: T,
    };
}

const Ctx = struct { raw_id: []const u8 };

const UserRepo = struct {
    pub fn find(_: *UserRepo, id: u32) u32 {
        return id * 2;
    }
};

const UserService = struct {
    repo: *UserRepo,
    pub fn byId(self: *UserService, id: u32) u32 {
        return self.repo.find(id);
    }
};

const UserController = struct {
    pub const prefix = "/api/users";
    pub const routes = .{get("/:id", show)};

    fn show(svc: *UserService, id: Path(u32)) u32 {
        return svc.byId(id.value);
    }
};

/// 编译期容器：每个 Bean 一个字段，字段名为类型全名。
fn Container(comptime Beans: []const type) type {
    var names: [Beans.len][]const u8 = undefined;
    for (Beans, 0..) |B, i| names[i] = @typeName(B);
    return @Struct(.auto, null, &names, Beans[0..Beans.len], &@splat(.{}));
}

/// 依据 handler 形参类型注入：*Bean 取容器字段，提取器从请求上下文解析。
fn invoke(comptime handler: anytype, beans: anytype, ctx: *Ctx) !u32 {
    const F = @typeInfo(@TypeOf(handler)).@"fn";
    var args: std.meta.ArgsTuple(@TypeOf(handler)) = undefined;
    inline for (F.param_types, 0..) |PT, i| {
        const T = PT.?;
        if (@typeInfo(T) == .pointer) {
            args[i] = &@field(beans, @typeName(@typeInfo(T).pointer.child));
        } else if (@hasDecl(T, "extractor_kind")) {
            args[i] = .{ .value = try std.fmt.parseInt(u32, ctx.raw_id, 10) };
        } else {
            @compileError("unsupported handler parameter: " ++ @typeName(T));
        }
    }
    return @call(.auto, handler, args);
}

test "comptime route + DI" {
    const C = Container(&.{ UserRepo, UserService });
    var beans: C = undefined;
    beans.@"proto.UserRepo" = .{};
    beans.@"proto.UserService" = .{ .repo = &beans.@"proto.UserRepo" };
    var ctx: Ctx = .{ .raw_id = "21" };

    const R = UserController.routes[0];
    try std.testing.expectEqualStrings("/:id", R.route_path);
    try std.testing.expectEqual(@as(u32, 42), try invoke(R.handler_fn, &beans, &ctx));

    ctx.raw_id = "abc";
    try std.testing.expectError(error.InvalidCharacter, invoke(R.handler_fn, &beans, &ctx));
}

test "zon config parse" {
    const Cfg = struct {
        server: struct { port: u16 = 8080, host: []const u8 = "127.0.0.1" } = .{},
    };
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var diag: std.zon.parse.Diagnostics = undefined;
    const cfg = try std.zon.parse.fromSlice(Cfg, .{
        .gpa = std.testing.allocator,
        .arena = arena.allocator(),
        .source = ".{ .server = .{ .port = 9000 } }",
        .diagnostics = &diag,
    });
    try std.testing.expectEqual(@as(u16, 9000), cfg.server.port);
    try std.testing.expectEqualStrings("127.0.0.1", cfg.server.host);
}
