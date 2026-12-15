//! DAO 内存实现。字符串由 DAO 自己复制；分页返回 core.PageResult(Entity)。
const std = @import("std");
const core = @import("core");
const domain = @import("domain");
const user_dao = @import("user_dao");
const user_error = @import("user_error");

const User = domain.User;
const UserId = domain.UserId;
const MemoryUserDao = @This();

allocator: std.mem.Allocator,
rows: std.ArrayList(User) = .empty,
next_id: UserId = 1,
locked: std.atomic.Value(bool) = .init(false),

pub fn init(allocator: std.mem.Allocator) MemoryUserDao {
    return .{ .allocator = allocator };
}

pub fn deinit(self: *MemoryUserDao) void {
    for (self.rows.items) |u| self.freeStrings(u);
    self.rows.deinit(self.allocator);
}

/// 存储独立副本；返回值的字符串借用 `rec`，不借用可被删除的 DAO 记录。
pub fn insert(self: *MemoryUserDao, rec: user_dao.NewUser) user_dao.Error!User {
    self.lock();
    defer self.unlock();
    if (self.indexOfEmail(rec.email) != null) return error.DuplicateEmail;
    const name = try self.allocator.dupe(u8, rec.name);
    errdefer self.allocator.free(name);
    const email = try self.allocator.dupe(u8, rec.email);
    errdefer self.allocator.free(email);
    const user: User = .{ .id = self.next_id, .name = name, .email = email, .password_hash = rec.password_hash };
    try self.rows.append(self.allocator, user);
    self.next_id += 1;
    return .{ .id = user.id, .name = rec.name, .email = rec.email, .password_hash = rec.password_hash };
}

/// 复制命中记录的字符串到请求 arena，避免与并发删除共享内存。
pub fn findById(self: *MemoryUserDao, id: UserId, arena: std.mem.Allocator) std.mem.Allocator.Error!?User {
    self.lock();
    defer self.unlock();
    for (self.rows.items) |u| {
        if (u.id != id) continue;
        const strings = try arena.alloc(u8, u.name.len + u.email.len);
        return copyUser(u, strings);
    }
    return null;
}

/// 复制当前页及其字符串，释放 DAO 锁后仍可安全读取。
/// 调用方持有 `out`，字符串与 `arena` 同寿命。
pub fn page(
    self: *MemoryUserDao,
    query: core.PageQuery,
    out: []User,
    arena: std.mem.Allocator,
) std.mem.Allocator.Error!core.PageResult(User) {
    self.lock();
    defer self.unlock();
    const q = query.normalized();
    const total = self.rows.items.len;
    if (total == 0 or q.page - 1 > (total - 1) / q.page_size) {
        return .{ .records = out[0..0], .total = total, .page = q.page, .page_size = q.page_size };
    }
    const offset = q.offset();
    const src = self.rows.items[offset..];
    const n = @min(@min(src.len, out.len), q.page_size);
    const records = src[0..n];
    var bytes: usize = 0;
    for (records) |u| bytes += u.name.len + u.email.len;
    var strings = try arena.alloc(u8, bytes);
    for (records, out[0..n]) |u, *row| {
        const nbytes = u.name.len + u.email.len;
        row.* = copyUser(u, strings[0..nbytes]);
        strings = strings[nbytes..];
    }
    return .{ .records = out[0..n], .total = total, .page = q.page, .page_size = q.page_size };
}

pub fn deleteById(self: *MemoryUserDao, id: UserId) user_error.DaoError!bool {
    self.lock();
    defer self.unlock();
    for (self.rows.items, 0..) |u, i| if (u.id == id) {
        self.freeStrings(u);
        _ = self.rows.orderedRemove(i);
        return true;
    };
    return false;
}

fn copyUser(user: User, strings: []u8) User {
    const name = strings[0..user.name.len];
    const email = strings[user.name.len..];
    @memcpy(name, user.name);
    @memcpy(email, user.email);
    return .{ .id = user.id, .name = name, .email = email, .password_hash = user.password_hash };
}

fn indexOfEmail(self: *const MemoryUserDao, email: []const u8) ?usize {
    for (self.rows.items, 0..) |u, i| if (std.ascii.eqlIgnoreCase(u.email, email)) return i;
    return null;
}
fn freeStrings(self: *MemoryUserDao, u: User) void {
    self.allocator.free(u.name);
    self.allocator.free(u.email);
}
fn lock(self: *MemoryUserDao) void {
    while (self.locked.cmpxchgWeak(false, true, .acquire, .monotonic) != null) std.atomic.spinLoopHint();
}
fn unlock(self: *MemoryUserDao) void {
    self.locked.store(false, .release);
}

comptime {
    user_dao.assertImpl(MemoryUserDao);
}
