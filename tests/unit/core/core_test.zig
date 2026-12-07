const std = @import("std");
const core = @import("core");
const testing = std.testing;

test "PageQuery normalizes invalid values" {
    const q = (core.PageQuery{ .page = 0, .page_size = 1000 }).normalized();
    try testing.expectEqual(@as(u32, 1), q.page);
    try testing.expectEqual(core.PageQuery.max_page_size, q.page_size);
    try testing.expectEqual(core.PageQuery.default_page_size, (core.PageQuery{ .page_size = 0 }).normalized().page_size);
    try testing.expectEqual(@as(usize, 40), (core.PageQuery{ .page = 3, .page_size = 20 }).offset());
}

test "PageResult preserves metadata while mapping records" {
    const r = core.PageResult(u32){ .records = &.{ 1, 2 }, .total = 25, .page = 2, .page_size = 10 };
    try testing.expectEqual(@as(usize, 3), r.totalPages());
    try testing.expect(r.hasNext());
    try testing.expect(r.hasPrevious());
    const doubled = try r.map(u64, testing.allocator, struct {
        fn f(x: u32) u64 {
            return @as(u64, x) * 2;
        }
    }.f);
    defer testing.allocator.free(doubled.records);
    try testing.expectEqualSlices(u64, &.{ 2, 4 }, doubled.records);
    try testing.expectEqual(@as(usize, 25), doubled.total);
}

const SampleError = error{ UserNotFound, DuplicateEmail };
const sample_catalog = core.ErrorCatalog(SampleError, .{
    .UserNotFound = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
    .DuplicateEmail = .{ .code = 2002, .status = .conflict, .message = "邮箱已注册" },
});

test "ErrorCatalog looks up entries and ignores foreign errors" {
    try testing.expectEqual(@as(u32, 2002), sample_catalog.lookup(error.DuplicateEmail).?.code);
    try testing.expectEqual(std.http.Status.not_found, sample_catalog.lookup(error.UserNotFound).?.status);
    try testing.expect(sample_catalog.lookup(error.OutOfMemory) == null);
    try testing.expect(comptime sample_catalog.contains("UserNotFound"));
    try testing.expect(!comptime sample_catalog.contains("Other"));
    try testing.expectEqual(@as(usize, 2), sample_catalog.entries.len);
}

test "assertUniqueCodes accepts disjoint catalogs" {
    const Builtin = core.ErrorCatalogOpts(error{NotFound}, .{
        .NotFound = .{ .code = 4404, .status = .not_found, .message = "not found" },
    }, .{ .is_framework = true });
    comptime core.assertUniqueCodes(Builtin, &.{sample_catalog});
}

test "ValidationErrors collects in order and counts overflow" {
    var v: core.ValidationErrors = .{};
    try testing.expect(v.isEmpty());
    v.add("email", "邮箱格式不正确");
    v.add("password", "密码至少 8 位");
    try testing.expectEqual(@as(usize, 2), v.slice().len);
    try testing.expectEqualStrings("password", v.slice()[1].field);
    for (0..core.ValidationErrors.capacity) |_| v.add("x", "y");
    try testing.expectEqual(core.ValidationErrors.capacity, v.len);
    try testing.expectEqual(@as(usize, 2), v.dropped);
}

test "ErrorResponse omits absent errors" {
    var buf: [256]u8 = undefined;
    var w: std.Io.Writer = .fixed(&buf);
    try w.print("{f}", .{std.json.fmt(core.ErrorResponse{ .code = 4404, .message = "not found", .trace_id = "" }, .{
        .emit_null_optional_fields = false,
    })});
    try testing.expectEqualStrings("{\"code\":4404,\"message\":\"not found\",\"trace_id\":\"\"}", w.buffered());
}
