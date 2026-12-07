//! 基础设施层：内存实现的 User 仓储，满足 `domain.assertRepository` 端口。
//!
//! 模块 `user_repo`，只依赖 `user_domain`。换成数据库实现时，
//! 只需新写一个满足同一端口的类型，并在 app.zig 里替换，上层代码不动。
//!
//! 线程安全：handler 可能在多个连接任务里并发执行，所有访问经自旋锁串行化。
//! 临界区只有几次比较与拷贝；DI 只能注入 Allocator/Bean/配置，拿不到 `Io`，
//! 所以不用 `Io.Mutex`。
//!
//! 字符串在插入时复制到仓储自己的分配器：调用方的切片来自请求 arena，
//! 响应写出后即失效。
const std = @import("std");
const domain = @import("user_domain");

const User = domain.User;
const UserId = domain.UserId;

const MemoryUserRepo = @This();

allocator: std.mem.Allocator,
users: std.ArrayList(User) = .empty,
next_id: UserId = 1,
locked: std.atomic.Value(bool) = .init(false),

/// DI 形参：`Allocator` 由容器注入。
pub fn init(allocator: std.mem.Allocator) MemoryUserRepo {
    return .{ .allocator = allocator };
}

pub fn deinit(self: *MemoryUserRepo) void {
    for (self.users.items) |u| self.freeStrings(u);
    self.users.deinit(self.allocator);
}

/// 重复判定与插入在同一临界区内完成，并发注册同一邮箱只有一个成功。
pub fn insert(self: *MemoryUserRepo, rec: domain.NewUserRecord) domain.RepoError!User {
    self.lock();
    defer self.unlock();

    if (self.indexOfEmail(rec.email) != null) return error.DuplicateEmail;

    const name = try self.allocator.dupe(u8, rec.name);
    errdefer self.allocator.free(name);
    const email = try self.allocator.dupe(u8, rec.email);
    errdefer self.allocator.free(email);

    const user: User = .{
        .id = self.next_id,
        .name = name,
        .email = email,
        .password_hash = rec.password_hash,
    };
    try self.users.append(self.allocator, user);
    self.next_id += 1;
    return user;
}

/// 返回值的字符串指向仓储内部存储，删除后失效；调用方在同一请求内用完。
pub fn findById(self: *MemoryUserRepo, id: UserId) ?User {
    self.lock();
    defer self.unlock();
    for (self.users.items) |u| if (u.id == id) return u;
    return null;
}

pub fn findByEmail(self: *MemoryUserRepo, email: []const u8) ?User {
    self.lock();
    defer self.unlock();
    const i = self.indexOfEmail(email) orelse return null;
    return self.users.items[i];
}

pub fn list(self: *MemoryUserRepo, offset: usize, out: []User) usize {
    self.lock();
    defer self.unlock();
    if (offset >= self.users.items.len) return 0;
    const src = self.users.items[offset..];
    const n = @min(src.len, out.len);
    @memcpy(out[0..n], src[0..n]);
    return n;
}

pub fn remove(self: *MemoryUserRepo, id: UserId) bool {
    self.lock();
    defer self.unlock();
    for (self.users.items, 0..) |u, i| {
        if (u.id == id) {
            self.freeStrings(u);
            _ = self.users.orderedRemove(i);
            return true;
        }
    }
    return false;
}

fn indexOfEmail(self: *const MemoryUserRepo, email: []const u8) ?usize {
    for (self.users.items, 0..) |u, i| {
        if (std.ascii.eqlIgnoreCase(u.email, email)) return i;
    }
    return null;
}

fn freeStrings(self: *MemoryUserRepo, u: User) void {
    self.allocator.free(u.name);
    self.allocator.free(u.email);
}

fn lock(self: *MemoryUserRepo) void {
    while (self.locked.cmpxchgWeak(false, true, .acquire, .monotonic) != null) {
        std.atomic.spinLoopHint();
    }
}

fn unlock(self: *MemoryUserRepo) void {
    self.locked.store(false, .release);
}

comptime {
    domain.assertRepository(MemoryUserRepo);
}

// ---------------------------------------------------------------------------

const testing = std.testing;
const zero_hash: domain.PasswordHash = @splat('0');

test "insert copies caller strings" {
    var repo = MemoryUserRepo.init(testing.allocator);
    defer repo.deinit();

    var name_buf = "ann".*;
    const u = try repo.insert(.{ .name = &name_buf, .email = "ann@example.com", .password_hash = zero_hash });
    name_buf[0] = 'X';
    try testing.expectEqualStrings("ann", repo.findById(u.id).?.name);
}

test "duplicate email is rejected case-insensitively" {
    var repo = MemoryUserRepo.init(testing.allocator);
    defer repo.deinit();

    _ = try repo.insert(.{ .name = "a", .email = "Ann@Example.com", .password_hash = zero_hash });
    try testing.expectError(error.DuplicateEmail, repo.insert(.{
        .name = "b",
        .email = "ann@example.com",
        .password_hash = zero_hash,
    }));
}

test "remove frees and list paginates" {
    var repo = MemoryUserRepo.init(testing.allocator);
    defer repo.deinit();

    _ = try repo.insert(.{ .name = "a", .email = "a@x.io", .password_hash = zero_hash });
    const b = try repo.insert(.{ .name = "b", .email = "b@x.io", .password_hash = zero_hash });
    _ = try repo.insert(.{ .name = "c", .email = "c@x.io", .password_hash = zero_hash });

    try testing.expect(repo.remove(b.id));
    try testing.expect(!repo.remove(b.id));

    var out: [2]User = undefined;
    try testing.expectEqual(@as(usize, 2), repo.list(0, &out));
    try testing.expectEqualStrings("c", out[1].name);
    try testing.expectEqual(@as(usize, 1), repo.list(1, &out));
    try testing.expectEqual(@as(usize, 0), repo.list(5, &out));
}

test "allocation failure leaves no partial record" {
    // 第 2 次分配（email 复制）失败：name 必须被回收，列表不变
    var failing = std.testing.FailingAllocator.init(testing.allocator, .{ .fail_index = 1 });
    var repo = MemoryUserRepo.init(failing.allocator());
    defer repo.deinit();

    try testing.expectError(error.OutOfMemory, repo.insert(.{
        .name = "a",
        .email = "a@x.io",
        .password_hash = zero_hash,
    }));
    try testing.expectEqual(@as(usize, 0), repo.users.items.len);
    try testing.expectEqual(@as(UserId, 1), repo.next_id);
}
