//! 接口测试：内存驱动，不开端口。
const std = @import("std");
const portico = @import("portico");
const hello = @import("hello_app");

const testing = std.testing;

test "GET / returns greeting" {
    var t: portico.testing.TestApp(hello.App) = undefined;
    try t.init(testing.allocator, .{}, .{});
    defer t.deinit();

    var res = try t.client.get("/");
    defer res.deinit();
    try testing.expectEqual(@as(u16, 200), res.status);
    try testing.expectEqualStrings("{\"message\":\"hello\"}", res.body);
}

test "unknown path is 404" {
    var t: portico.testing.TestApp(hello.App) = undefined;
    try t.init(testing.allocator, .{}, .{});
    defer t.deinit();

    var res = try t.client.get("/nope");
    defer res.deinit();
    try testing.expectEqual(@as(u16, 404), res.status);
}
