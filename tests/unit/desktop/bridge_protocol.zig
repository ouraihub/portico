const testing = @import("std").testing;
const protocol = @import("portico_desktop").bridge;

test "valid request and static dispatch" {
    const parsed = protocol.Bridge.parse("{\"id\":\"abc\",\"method\":\"window.minimize\",\"params\":{}}");
    try testing.expectEqual(protocol.BridgeCommand.window_minimize, parsed.outcome.request.command);
    var out: [protocol.max_response]u8 = undefined;
    const response = try protocol.Bridge.response(&out, parsed.id, null);
    try testing.expectEqualStrings("{\"id\":\"abc\",\"ok\":true,\"result\":null}", response);
    try testing.expectEqual(protocol.BridgeCommand.clipboard_write, protocol.command("clipboard.write").?);
}

test "malformed and invalid requests have stable codes" {
    try testing.expectEqual(protocol.ErrorCode.invalid_json, protocol.Bridge.parse("not-json").outcome.failure);
    try testing.expectEqual(protocol.ErrorCode.missing_id, protocol.Bridge.parse("{\"method\":\"window.close\",\"params\":{}}").outcome.failure);
    try testing.expectEqual(protocol.ErrorCode.unknown_command, protocol.Bridge.parse("{\"id\":\"x\",\"method\":\"window.nope\",\"params\":{}}").outcome.failure);
    try testing.expectEqual(protocol.ErrorCode.invalid_params, protocol.Bridge.parse("{\"id\":\"x\",\"method\":\"window.close\",\"params\":[]}").outcome.failure);
}

test "size bounds reject oversized data without echoing input" {
    var message: [protocol.max_message + 1]u8 = undefined;
    @memset(&message, 'x');
    try testing.expectEqual(protocol.ErrorCode.message_too_large, protocol.Bridge.parse(&message).outcome.failure);
    const long_id = "{\"id\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\",\"method\":\"window.close\",\"params\":{}}";
    try testing.expectEqual(protocol.ErrorCode.id_too_large, protocol.Bridge.parse(long_id).outcome.failure);
}

test "request limits apply to decoded IDs and encoded params" {
    const params = ",\"method\":\"fixture.read\",\"params\":{}}";
    const escaped: [protocol.max_id + 1][6]u8 = @splat("\\u0061".*);
    const flat: [(protocol.max_id + 1) * 6]u8 = @bitCast(escaped);
    const exact_id = "{\"id\":\"" ++ flat[0 .. protocol.max_id * 6].* ++ "\"" ++ params;
    const oversized_id = "{\"id\":\"" ++ flat ++ "\"" ++ params;
    try testing.expectEqual(protocol.BridgeCommand.fixture_read, protocol.Bridge.parse(exact_id).outcome.request.command);
    try testing.expectEqual(protocol.ErrorCode.id_too_large, protocol.Bridge.parse(oversized_id).outcome.failure);

    const open = "{\"id\":\"42\",\"method\":\"clipboard.write\",\"params\":{\"text\":\"";
    const close = "\"}}";
    const text: [protocol.max_clipboard_params - "{\"text\":\"\"}".len]u8 = @splat('a');
    try testing.expectEqual(protocol.BridgeCommand.clipboard_write, protocol.Bridge.parse(open ++ text ++ close).outcome.request.command);
    try testing.expectEqual(protocol.ErrorCode.params_too_large, protocol.Bridge.parse(open ++ text ++ "a" ++ close).outcome.failure);
    try testing.expectEqual(protocol.ErrorCode.invalid_params, protocol.Bridge.parse(open ++ "a\",\"text\":\"b" ++ close).outcome.failure);
    try testing.expectEqual(protocol.ErrorCode.invalid_params, protocol.Bridge.parse(open ++ "\\u0000" ++ close).outcome.failure);
}

test "failure preserves the correlation ID but does not return input params" {
    const parsed = protocol.Bridge.parse("{\"id\":\"a\\\"b\",\"method\":\"fixture.read\",\"params\":{\"private\":\"not-in-reply\"}}");
    var out: [protocol.max_response]u8 = undefined;
    try testing.expectEqualStrings("{\"id\":\"a\\\"b\",\"ok\":false,\"error\":{\"code\":\"invalid_params\"}}", try protocol.Bridge.response(&out, parsed.id, parsed.outcome.failure));
}

test "application operations resolve only to registered JSON POST routes" {
    const desktop = @import("portico_desktop");
    const std = @import("std");
    const table = desktop.httpOperations(&.{"read_sample"});
    const grant = "\"01234567890123456789012345678901:json:";
    var scratch: [256]u8 = undefined;
    const good = protocol.parseWebMessage(grant ++ "{\\\"id\\\":\\\"a\\\",\\\"method\\\":\\\"read_sample\\\",\\\"params\\\":{}}\"", &scratch, table);
    try testing.expectEqual(protocol.BridgeCommand.http_post, good.outcome.request.command);
    const path = std.unicode.utf8ToUtf16LeStringLiteral("/api/ipc/read_sample");
    try testing.expectEqualSlices(u16, path, std.mem.span(good.outcome.request.path.?));
    const denied = protocol.parseWebMessage(grant ++ "{\\\"id\\\":\\\"a\\\",\\\"method\\\":\\\"read_other\\\",\\\"params\\\":{}}\"", &scratch, table);
    try testing.expectEqual(protocol.ErrorCode.unknown_command, denied.outcome.failure);
    const wrong_shape = protocol.parseWebMessage(grant ++ "{\\\"id\\\":\\\"a\\\",\\\"method\\\":\\\"read_sample\\\",\\\"params\\\":[]}\"", &scratch, table);
    try testing.expectEqual(protocol.ErrorCode.invalid_params, wrong_shape.outcome.failure);
}

test "native commands require the exact declared grant" {
    const desktop = @import("portico_desktop");
    const window_close = protocol.command("window.close").?;
    const clipboard_write = protocol.command("clipboard.write").?;
    const grants: desktop.Permissions = .{ .window = true, .clipboard_read = true };
    try testing.expect(grants.allows(protocol.nativePermission(window_close).?));
    try testing.expect(!grants.allows(protocol.nativePermission(clipboard_write).?));
    try testing.expectEqual(null, protocol.nativePermission(.http_post));
}

test "shell commands require explicit grants and reject unrecognized or malformed fields" {
    const desktop = @import("portico_desktop");
    const good = protocol.Bridge.parse("{\"id\":\"1\",\"method\":\"notification.show\",\"params\":{\"title\":\"a\\u4e2d\",\"body\":\"b\\u00e9\"}}");
    const request = good.outcome.request;
    try testing.expectEqual(desktop.Permission.notifications, protocol.nativePermission(request.command).?);
    try testing.expect(!(desktop.Permissions{}).allows(.notifications));
    var scratch: [16]u8 = undefined;
    const text = protocol.decodeParams(protocol.NotificationParams, request.params, &scratch).?;
    try testing.expectEqualStrings("a中", text.title);
    try testing.expectEqualStrings("bé", text.body);
    const shortcut = protocol.Bridge.parse("{\"id\":\"1\",\"method\":\"shortcut.register\",\"params\":{\"id\":17,\"key\":121,\"mod\\u0069fiers\":16387}}").outcome.request;
    const keys = protocol.decodeParams(protocol.ShortcutParams, shortcut.params, &.{}).?;
    try testing.expectEqual(protocol.ShortcutParams{ .id = 17, .key = 121, .modifiers = 16387 }, keys);
    for ([_][]const u8{
        "{\"id\":\"1\",\"method\":\"dialog.openFile\",\"params\":{\"path\":\"C:/private\"}}",
        "{\"id\":\"1\",\"method\":\"notification.show\",\"params\":{\"title\":\"t\",\"body\":\"b\",\"extra\":\"x\"}}",
        "{\"id\":\"1\",\"method\":\"shortcut.register\",\"params\":{\"id\":1,\"key\":0,\"modifiers\":3}}",
        "{\"id\":\"1\",\"method\":\"shortcut.unregister\",\"params\":{\"id\":4294967296}}",
        "{\"id\":\"1\",\"method\":\"shell.openExternal\",\"params\":{\"url\":\"https://example.com@elsewhere.test/\"}}",
    }) |bad| try testing.expectEqual(protocol.ErrorCode.invalid_params, protocol.Bridge.parse(bad).outcome.failure);
}
