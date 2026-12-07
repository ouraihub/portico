//! DAO 内存实现。字符串由 DAO 自己复制；分页返回 core.PageResult(Entity)。
const std = @import("std");
const core = @import("core");
const domain = @import("domain");
const user_dao = @import("user_dao");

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
    return user;
}

pub fn findById(self: *MemoryUserDao, id: UserId) ?User {
    self.lock();
    defer self.unlock();
    for (self.rows.items) |u| if (u.id == id) return u;
    return null;
}

pub fn findByEmail(self: *MemoryUserDao, email: []const u8) ?User {
    self.lock();
    defer self.unlock();
    const i = self.indexOfEmail(email) orelse return null;
    return self.rows.items[i];
}

pub fn page(self: *MemoryUserDao, query: core.PageQuery, out: []User) core.PageResult(User) {
    self.lock();
    defer self.unlock();
    const q = query.normalized();
    const offset = q.offset();
    const total = self.rows.items.len;
    if (offset >= total) return .{ .records = out[0..0], .total = total, .page = q.page, .page_size = q.page_size };
    const src = self.rows.items[offset..];
    const n = @min(@min(src.len, out.len), q.page_size);
    @memcpy(out[0..n], src[0..n]);
    return .{ .records = out[0..n], .total = total, .page = q.page, .page_size = q.page_size };
}

pub fn deleteById(self: *MemoryUserDao, id: UserId) bool {
    self.lock();
    defer self.unlock();
    for (self.rows.items, 0..) |u, i| if (u.id == id) {
        self.freeStrings(u);
        _ = self.rows.orderedRemove(i);
        return true;
    };
    return false;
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
