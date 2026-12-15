//! dao 层单测：复制语义、去重、分页、失败回滚。
const std = @import("std");
const core = @import("core");
const domain = @import("domain");
const MemoryUserDao = @import("memory_user_dao");

const testing = std.testing;
const zero_hash: domain.PasswordHash = @splat('0');

fn rec(name: []const u8, email: []const u8) @import("user_dao").NewUser {
    return .{ .name = name, .email = email, .password_hash = zero_hash };
}

test "insert copies caller strings" {
    var dao = MemoryUserDao.init(testing.allocator);
    defer dao.deinit();

    var name_buf = "ann".*;
    const u = try dao.insert(.{ .name = &name_buf, .email = "ann@example.com", .password_hash = zero_hash });
    name_buf[0] = 'X';
    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const stored = (try dao.findById(u.id, arena.allocator())).?;
    try testing.expect(try dao.deleteById(u.id));
    try testing.expectEqualStrings("ann", stored.name);
}

test "duplicate email is rejected case-insensitively" {
    var dao = MemoryUserDao.init(testing.allocator);
    defer dao.deinit();
    _ = try dao.insert(rec("a", "Ann@Example.com"));
    try testing.expectError(error.DuplicateEmail, dao.insert(rec("b", "ann@example.com")));
}

test "page returns PageResult and honours the cap" {
    var dao = MemoryUserDao.init(testing.allocator);
    defer dao.deinit();
    _ = try dao.insert(rec("a", "a@x.io"));
    _ = try dao.insert(rec("b", "b@x.io"));
    _ = try dao.insert(rec("c", "c@x.io"));

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    var out: [8]domain.User = undefined;
    const p1 = try dao.page(.{ .page = 1, .page_size = 2 }, &out, arena.allocator());
    try testing.expectEqual(@as(usize, 3), p1.total);
    try testing.expectEqual(@as(usize, 2), p1.records.len);
    try testing.expectEqual(@as(usize, 2), p1.totalPages());

    const p2 = try dao.page(.{ .page = 2, .page_size = 2 }, &out, arena.allocator());
    try testing.expectEqual(@as(usize, 1), p2.records.len);
    try testing.expectEqualStrings("c", p2.records[0].name);

    // 超大页大小被夹紧到上限
    const capped = try dao.page(.{ .page = 1, .page_size = 1_000_000 }, &out, arena.allocator());
    try testing.expectEqual(core.PageQuery.max_page_size, capped.page_size);

    const beyond = try dao.page(.{ .page = 4_294_967_295 }, &out, arena.allocator());
    try testing.expectEqual(@as(usize, 0), beyond.records.len);
}

test "page snapshot remains readable after the record is deleted" {
    var dao = MemoryUserDao.init(testing.allocator);
    defer dao.deinit();
    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    const user = try dao.insert(rec("ann", "ann@example.com"));
    var out: [1]domain.User = undefined;
    const snapshot = try dao.page(.{}, &out, arena.allocator());
    try testing.expect(try dao.deleteById(user.id));
    try testing.expectEqualStrings("ann", snapshot.records[0].name);
    try testing.expectEqualStrings("ann@example.com", snapshot.records[0].email);
}

test "deleteById frees and reports missing" {
    var dao = MemoryUserDao.init(testing.allocator);
    defer dao.deinit();
    const b = try dao.insert(rec("b", "b@x.io"));
    try testing.expect(try dao.deleteById(b.id));
    try testing.expect(!try dao.deleteById(b.id));
}

test "allocation failure leaves no partial row" {
    var failing = std.testing.FailingAllocator.init(testing.allocator, .{ .fail_index = 1 });
    var dao = MemoryUserDao.init(failing.allocator());
    defer dao.deinit();
    try testing.expectError(error.OutOfMemory, dao.insert(rec("a", "a@x.io")));
    try testing.expectEqual(@as(usize, 0), dao.rows.items.len);
    try testing.expectEqual(@as(domain.UserId, 1), dao.next_id);
}
