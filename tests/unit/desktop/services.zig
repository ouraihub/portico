const std = @import("std");
const desktop = @import("portico_desktop");
const testing = std.testing;

const native = desktop.testing.nativeServices;

test "clipboard read and file dialogs require independent grants" {
    const service = desktop.Services.init(.{ .clipboard = true });
    const matrix = service.capabilities();
    try testing.expectEqual(if (native) desktop.CapabilityStatus.available else .unavailable, matrix.get(.clipboard));
    try testing.expectEqual(if (native) desktop.CapabilityStatus.denied else .unavailable, matrix.get(.clipboard_read));
    try testing.expectEqual(if (native) desktop.CapabilityStatus.denied else .unavailable, matrix.get(.file_dialog));
    try testing.expectError(if (native) error.PermissionDenied else error.UnsupportedPlatform, service.clipboard.read(testing.allocator));
    try testing.expectError(if (native) error.PermissionDenied else error.UnsupportedPlatform, service.dialogs.pick(testing.allocator, .select_folder));
    try testing.expectError(if (native) error.PermissionDenied else error.UnsupportedPlatform, service.paths.resolve(testing.allocator, testing.io, "org.portico.tests", .logs));
}

test "Linux optional shell services remain unavailable even with grants" {
    if (!desktop.testing.linuxEnabled) return error.SkipZigTest;
    const service = desktop.Services.init(.{
        .clipboard_read = true,
        .file_dialog = true,
        .paths = true,
        .external_links = true,
        .notifications = true,
        .tray = true,
        .shortcuts = true,
    });
    const matrix = service.capabilities();
    for ([_]desktop.Capability{ .clipboard_read, .file_dialog, .paths, .external_links }) |cap| {
        try testing.expectEqual(.available, matrix.get(cap));
    }
    for ([_]desktop.Capability{ .notifications, .tray, .shortcuts }) |cap| {
        try testing.expectEqual(.unavailable, matrix.get(cap));
    }
    try testing.expectError(error.UnsupportedPlatform, service.notifications.show("Title", "Body"));
    try testing.expectError(error.UnsupportedPlatform, service.tray.create("App"));
    try testing.expectError(error.UnsupportedPlatform, service.shortcuts.register(1, 0, 0));
}

test "Linux clipboard rejects non-text before attempting display access" {
    if (!desktop.testing.linuxEnabled) return error.SkipZigTest;
    try testing.expectError(error.PlatformFailure, desktop.writeClipboardText("a\x00b"));
    try testing.expectError(error.PlatformFailure, desktop.writeClipboardText("\xff"));
}

test "external URLs require both a grant and an exact configured HTTPS target" {
    if (!native) return error.SkipZigTest;
    const openExternal = desktop.testing.openExternal;
    const approved = "https://example.invalid/help";
    const insecure = "http://example.invalid/help";
    const grants: desktop.Permissions = .{ .external_links = true };
    try testing.expectError(error.PermissionDenied, openExternal(.{}, &.{approved}, approved));
    try testing.expectError(error.PermissionDenied, openExternal(grants, &.{approved}, approved ++ "?next=other"));
    try testing.expectError(error.PermissionDenied, openExternal(grants, &.{insecure}, insecure));
}

test "shell text truncates without splitting a surrogate pair" {
    if (@TypeOf(desktop.testing.shellText) == type) return error.SkipZigTest;
    const boundedText = desktop.testing.shellText;
    var out: [4]u16 = undefined;
    try boundedText(&out, "a😀z");
    try std.testing.expectEqual([4]u16{ 'a', 0xd83d, 0xde00, 0 }, out);
    try boundedText(&out, "ab😀");
    try std.testing.expectEqual([4]u16{ 'a', 'b', 0, 0 }, out);
    try std.testing.expectError(error.PlatformFailure, boundedText(&out, "a\x00b"));
}
