//! 业务层：注册、查询、删除用户的规则编排。
//!
//! 模块 `user_service`，只依赖 `user_domain`。
//! 这里写 `@import("portico")` 会编译失败（模块图里没有这个依赖），
//! 这是「业务层不依赖 web 框架」的构建期证明，见 build.zig 的 users 段。
const std = @import("std");
const domain = @import("user_domain");

pub const User = domain.User;
pub const UserId = domain.UserId;

/// 业务错误。web 层负责映射成 HTTP 语义。
pub const Error = domain.ValidationError || domain.RepoError || error{NotFound};

pub const Registration = struct {
    name: []const u8,
    email: []const u8,
    password: []const u8,
};

/// 按仓储实现实例化服务。仓储以 `*Repo` 形参由 DI 容器注入。
pub fn UserService(comptime Repo: type) type {
    comptime domain.assertRepository(Repo);

    return struct {
        const Self = @This();

        repo: *Repo,

        pub fn init(repo: *Repo) Self {
            return .{ .repo = repo };
        }

        /// 校验全部通过后才访问仓储；重复邮箱由仓储在插入时原子判定。
        pub fn register(self: *Self, input: Registration) Error!User {
            const name = try domain.normalizeName(input.name);
            try domain.validateEmail(input.email);
            try domain.validatePassword(input.password);

            return self.repo.insert(.{
                .name = name,
                .email = input.email,
                .password_hash = domain.hashPassword(input.password),
            });
        }

        pub fn get(self: *Self, id: UserId) Error!User {
            return self.repo.findById(id) orelse error.NotFound;
        }

        /// 写入 `out`，返回条数。分配由调用方决定。
        pub fn list(self: *Self, offset: usize, out: []User) usize {
            return self.repo.list(offset, out);
        }

        pub fn remove(self: *Self, id: UserId) Error!void {
            if (!self.repo.remove(id)) return error.NotFound;
        }
    };
}

// --- 单测：测试替身仓储，不链接 web 与 infra ---------------------------------

const testing = std.testing;

/// 定长数组实现的仓储替身。字符串不复制，测试里只用字面量。
const FakeRepo = struct {
    slots: [8]?User = @splat(null),
    next_id: UserId = 1,
    inserts: usize = 0,

    pub fn insert(self: *FakeRepo, rec: domain.NewUserRecord) domain.RepoError!User {
        self.inserts += 1;
        if (self.findByEmail(rec.email) != null) return error.DuplicateEmail;
        for (&self.slots) |*slot| {
            if (slot.* == null) {
                slot.* = .{ .id = self.next_id, .name = rec.name, .email = rec.email, .password_hash = rec.password_hash };
                self.next_id += 1;
                return slot.*.?;
            }
        }
        return error.OutOfMemory;
    }

    pub fn findById(self: *FakeRepo, id: UserId) ?User {
        for (self.slots) |slot| if (slot) |u| if (u.id == id) return u;
        return null;
    }

    pub fn findByEmail(self: *FakeRepo, email: []const u8) ?User {
        for (self.slots) |slot| if (slot) |u| if (std.ascii.eqlIgnoreCase(u.email, email)) return u;
        return null;
    }

    pub fn list(self: *FakeRepo, offset: usize, out: []User) usize {
        var n: usize = 0;
        var seen: usize = 0;
        for (self.slots) |slot| if (slot) |u| {
            if (seen >= offset and n < out.len) {
                out[n] = u;
                n += 1;
            }
            seen += 1;
        };
        return n;
    }

    pub fn remove(self: *FakeRepo, id: UserId) bool {
        for (&self.slots) |*slot| if (slot.*) |u| if (u.id == id) {
            slot.* = null;
            return true;
        };
        return false;
    }
};

const Service = UserService(FakeRepo);

fn reg(name: []const u8, email: []const u8, password: []const u8) Registration {
    return .{ .name = name, .email = email, .password = password };
}

test "register trims name and stores only the hash" {
    var repo: FakeRepo = .{};
    var svc = Service.init(&repo);
    const u = try svc.register(reg("  ann ", "ann@example.com", "s3cretpass"));
    try testing.expectEqual(@as(UserId, 1), u.id);
    try testing.expectEqualStrings("ann", u.name);
    try testing.expect(std.mem.indexOf(u8, &u.password_hash, "s3cret") == null);
}

test "duplicate email is rejected case-insensitively" {
    var repo: FakeRepo = .{};
    var svc = Service.init(&repo);
    _ = try svc.register(reg("ann", "ann@example.com", "password1"));
    try testing.expectError(error.DuplicateEmail, svc.register(reg("x", "ANN@example.com", "password2")));
}

test "validation fails before touching the repository" {
    var repo: FakeRepo = .{};
    var svc = Service.init(&repo);
    try testing.expectError(error.InvalidEmail, svc.register(reg("a", "bad", "password1")));
    try testing.expectError(error.WeakPassword, svc.register(reg("a", "a@b.co", "short")));
    try testing.expectError(error.InvalidName, svc.register(reg(" ", "a@b.co", "password1")));
    try testing.expectEqual(@as(usize, 0), repo.inserts);
}

test "get and remove report NotFound" {
    var repo: FakeRepo = .{};
    var svc = Service.init(&repo);
    const u = try svc.register(reg("ann", "ann@example.com", "password1"));
    try testing.expectEqualStrings("ann", (try svc.get(u.id)).name);
    try svc.remove(u.id);
    try testing.expectError(error.NotFound, svc.get(u.id));
    try testing.expectError(error.NotFound, svc.remove(u.id));
}

test "list honours offset and output capacity" {
    var repo: FakeRepo = .{};
    var svc = Service.init(&repo);
    _ = try svc.register(reg("a", "a@x.co", "password1"));
    _ = try svc.register(reg("b", "b@x.co", "password1"));
    _ = try svc.register(reg("c", "c@x.co", "password1"));

    var buf: [2]User = undefined;
    try testing.expectEqual(@as(usize, 2), svc.list(0, &buf));
    try testing.expectEqualStrings("a", buf[0].name);
    try testing.expectEqual(@as(usize, 1), svc.list(2, &buf));
    try testing.expectEqualStrings("c", buf[0].name);
}
