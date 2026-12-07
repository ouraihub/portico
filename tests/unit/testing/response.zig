const std = @import("std");
const testing = std.testing;
const response = @import("testing_response");
const parse = response.parse;

test "response header lookup is case insensitive" {
    const raw = "HTTP/1.1 200 OK\r\ncontent-type: application/json\r\nx-trace-id: abc\r\n\r\n{}";
    var res = try parse(testing.allocator, raw);
    defer res.deinit();
    try testing.expectEqual(@as(u16, 200), res.status);
    try testing.expectEqualStrings("application/json", res.header("Content-Type").?);
    try testing.expectEqualStrings("abc", res.header("X-Trace-Id").?);
    try testing.expect(res.header("missing") == null);
    try testing.expectEqualStrings("{}", res.body);
}

test "response json parsing" {
    const raw = "HTTP/1.1 200 OK\r\ncontent-type: application/json\r\n\r\n{\"id\":7}";
    var res = try parse(testing.allocator, raw);
    defer res.deinit();
    var parsed = try res.json();
    defer parsed.deinit();
    try testing.expectEqual(@as(i64, 7), parsed.value.object.get("id").?.integer);
}

test "malformed response is rejected" {
    try testing.expectError(error.InvalidResponse, parse(testing.allocator, "garbage"));
}
