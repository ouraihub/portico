const std = @import("std");
const testing = std.testing;
const log = @import("log");
const TraceId = log.TraceId;
const Safe = log.Safe;
const isLoggable = log.isLoggable;
const validateEventName = log.validateEventName;

test "event name validation accepts three segments" {
    comptime validateEventName("http.request.done");
    comptime validateEventName("config.load.failed");
    comptime validateEventName("server.listen.start");
}

test "trace id parse roundtrip" {
    const id = TraceId.parse("0123456789abcdef0123456789abcdef").?;
    try testing.expect(id.set);
    var buf: [32]u8 = undefined;
    const hex = try std.fmt.bufPrint(&buf, "{x}", .{id.bytes});
    try testing.expectEqualStrings("0123456789abcdef0123456789abcdef", hex);
}

test "trace id parse rejects bad input" {
    try testing.expect(TraceId.parse("short") == null);
    try testing.expect(TraceId.parse("zzzz456789abcdef0123456789abcdef") == null);
    try testing.expect(TraceId.parse("0123456789ABCDEF0123456789abcdef") != null);
}

test "loggable types" {
    try testing.expect(isLoggable(u32));
    try testing.expect(isLoggable(bool));
    try testing.expect(isLoggable(std.http.Status));
    try testing.expect(isLoggable(Safe));
    try testing.expect(isLoggable(TraceId));
    try testing.expect(isLoggable(?u32));
    try testing.expect(!isLoggable([]const u8));
    try testing.expect(!isLoggable([]u8));
    try testing.expect(!isLoggable(struct { a: u32 }));
}

test "Safe constants are loggable" {
    try testing.expectEqualStrings("fixed", Safe.init("fixed").text);
}
