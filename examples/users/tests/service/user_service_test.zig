//! service 层单测：DAO 替身，不链接 dao 实现与 portico。
const std = @import("std");
const core = @import("core");
const domain = @import("domain");
const user_dao = @import("user_dao");
const user_service = @import("user_service");

const testing = std.testing;
const rules = user_service.rules;

const FakeDao = struct {
    slots: [8]?domain.User = @splat(null),
    next_id: domain.UserId = 1,
    inserts: usize = 0,

    pub fn insert(self: *FakeDao, rec: user_dao.NewUser) user_dao.Error!domain.User {
        self.inserts += 1;
        for (&self.slots) |*slot| {
            if (slot.* == null) {
                slot.* = .{ .id = self.next_id, .name = rec.name, .email = rec.email, .password_hash = rec.password_hash };
                self.next_id += 1;
                return slot.*.?;
            }
        }
        return error.OutOfMemory;
    }
    pub fn findById(self: *FakeDao, id: domain.UserId, arena: std.mem.Allocator) std.mem.Allocator.Error!?domain.User {
        for (self.slots) |slot| if (slot) |u| {
            if (u.id != id) continue;
            var snapshot = u;
            snapshot.name = try arena.dupe(u8, u.name);
            snapshot.email = try arena.dupe(u8, u.email);
            return snapshot;
        };
        return null;
    }
    pub fn page(
        self: *FakeDao,
        q: core.PageQuery,
        out: []domain.User,
        arena: std.mem.Allocator,
    ) std.mem.Allocator.Error!core.PageResult(domain.User) {
        var n: usize = 0;
        var seen: usize = 0;
        for (self.slots) |slot| if (slot) |u| {
            if (seen >= q.offset() and n < out.len and n < q.page_size) {
                out[n] = u;
                out[n].name = try arena.dupe(u8, u.name);
                out[n].email = try arena.dupe(u8, u.email);
                n += 1;
            }
            seen += 1;
        };
        return .{ .records = out[0..n], .total = seen, .page = q.page, .page_size = q.page_size };
    }
    pub fn deleteById(self: *FakeDao, id: domain.UserId) !bool {
        for (&self.slots) |*slot| if (slot.*) |u| if (u.id == id) {
            slot.* = null;
            return true;
        };
        return false;
    }
};

const Service = user_service.UserService(FakeDao);

fn create(name: []const u8, email: []const u8, password: []const u8) domain.UserCreateDto {
    return .{ .name = name, .email = email, .password = password };
}

test "register trims name and stores only the hash" {
    var dao: FakeDao = .{};
    var svc = Service.init(&dao);
    var v: core.ValidationErrors = .{};

    const u = try svc.register(create("  ann ", "ann@example.com", "s3cretpass"), &v);
    try testing.expect(v.isEmpty());
    try testing.expectEqualStrings("ann", u.name);
    try testing.expect(std.mem.indexOf(u8, &u.password_hash, "s3cret") == null);
}

test "all validation errors are collected before returning" {
    var dao: FakeDao = .{};
    var svc = Service.init(&dao);
    var v: core.ValidationErrors = .{};

    try testing.expectError(error.ValidationFailed, svc.register(create(" ", "bad", "short"), &v));
    try testing.expectEqual(@as(usize, 3), v.slice().len);
    try testing.expectEqualStrings("name", v.slice()[0].field);
    try testing.expectEqualStrings("email", v.slice()[1].field);
    try testing.expectEqualStrings("password", v.slice()[2].field);
    // 校验失败不访问 dao
    try testing.expectEqual(@as(usize, 0), dao.inserts);
}

test "missing user reports UserNotFound" {
    var dao: FakeDao = .{};
    var svc = Service.init(&dao);

    var v: core.ValidationErrors = .{};
    const u = try svc.register(create("ann", "ann@example.com", "password1"), &v);
    try svc.deleteById(u.id);
    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    try testing.expectError(error.UserNotFound, svc.getById(u.id, arena.allocator()));
    try testing.expectError(error.UserNotFound, svc.deleteById(u.id));
}

test "page returns PageResult with metadata" {
    var dao: FakeDao = .{};
    var svc = Service.init(&dao);
    var v: core.ValidationErrors = .{};
    _ = try svc.register(create("a", "a@x.co", "password1"), &v);
    _ = try svc.register(create("b", "b@x.co", "password1"), &v);
    _ = try svc.register(create("c", "c@x.co", "password1"), &v);

    var arena = std.heap.ArenaAllocator.init(testing.allocator);
    defer arena.deinit();
    var buf: [8]domain.User = undefined;
    const first = try svc.page(.{ .page = 1, .page_size = 2 }, &buf, arena.allocator());
    try testing.expectEqual(@as(usize, 2), first.records.len);
    try testing.expectEqual(@as(usize, 3), first.total);
    try testing.expect(first.hasNext());

    const second = try svc.page(.{ .page = 2, .page_size = 2 }, &buf, arena.allocator());
    try testing.expectEqual(@as(usize, 1), second.records.len);
    try testing.expectEqualStrings("c", second.records[0].name);
    try testing.expect(second.hasPrevious());
}

test "rules only add fixed messages" {
    var v: core.ValidationErrors = .{};
    rules.validateEmail("bad", &v);
    try testing.expectEqualStrings("邮箱格式不正确", v.slice()[0].message);
    try testing.expect(std.mem.indexOf(u8, v.slice()[0].message, "bad") == null);
}
