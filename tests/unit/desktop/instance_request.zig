const std = @import("std");
const protocol = @import("portico_desktop").testing.instanceProtocol;

const testing = std.testing;

test "request frames reject malformed and invalid payloads" {
    var frame: [protocol.max_frame]u8 = undefined;
    try testing.expectEqual(protocol.Request.activate, protocol.decode(protocol.encode(&frame, .activate).?).?);

    var malformed = [_]u8{ 0x50, 0, 0, 1, 'x' };
    try testing.expect(protocol.decode(&malformed) == null);
    malformed[1] = 9;
    malformed[3] = 0;
    try testing.expect(protocol.decode(malformed[0..4]) == null);

    try testing.expect(protocol.encode(&frame, .{ .open_deep_link = "/api/no" }) == null);
    try testing.expect(protocol.encode(&frame, .{ .open_deep_link = "/a?b" }) == null);
    try testing.expect(protocol.encode(&frame, .{ .new_window = "../bad" }) == null);
    try testing.expect(protocol.encode(&frame, .{ .new_window = "a~b" }) == null);
}

test "request frames preserve valid borrowed payload" {
    var frame: [protocol.max_frame]u8 = undefined;
    const bytes = protocol.encode(&frame, .{ .open_deep_link = "/docs/start/" }).?;
    switch (protocol.decode(bytes).?) {
        .open_deep_link => |value| try testing.expectEqualStrings("/docs/start/", value),
        else => return error.Unexpected,
    }
    const name = protocol.encode(&frame, .{ .new_window = "settings" }).?;
    switch (protocol.decode(name).?) {
        .new_window => |value| try testing.expectEqualStrings("settings", value),
        else => return error.Unexpected,
    }
}
