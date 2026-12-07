//! 请求经过内存分发；夹具初始化绑定临时端口，不启动 accept 循环。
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
