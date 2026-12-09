const std = @import("std");
const desktop = @import("portico_desktop");
const testing = std.testing;

test "manifest validates static grants and projects portable release metadata" {
    const manifest: desktop.Manifest = .{
        .id = "org.portico-workbench_2",
        .name = "Workbench",
        .display_name = "Workbench 工作台",
        .version = "1.2.3-rc.1+build.7",
        .windows = &.{
            .{ .label = "main", .title = "Workbench", .frontend_entry = "/workbench/" },
            .{ .label = "help", .title = "Help", .frontend_entry = "/api-guide" },
        },
        .frontend = .{ .entry = "/workbench/deep.link" },
        .permissions = .{ .window = true, .clipboard = true, .external_links = true },
        .icons = &.{.{ .path = "assets/icons/workbench.png" }},
        .targets = &.{ .windows_x86_64, .macos_aarch64, .linux_x86_64 },
    };
    desktop.validateManifest(manifest, &.{ .window, .clipboard, .window, .external_links });

    const metadata: desktop.PackageMetadata = manifest.packageMetadata();
    try testing.expectEqualStrings("org.portico-workbench_2", metadata.app_id);
    try testing.expectEqualStrings("Workbench 工作台", metadata.display_name);
    try testing.expectEqualStrings("1.2.3-rc.1+build.7", metadata.version);
    try testing.expectEqualStrings("assets/icons/workbench.png", metadata.icons[0].path);
    try testing.expectEqualSlices(desktop.Target, &.{ .windows_x86_64, .macos_aarch64, .linux_x86_64 }, metadata.targets);
}

test "all capabilities are denied by default when implemented" {
    const permissions: desktop.Permissions = .{};
    for (std.enums.values(desktop.Capability)) |cap| {
        try testing.expectEqual(.denied, desktop.capabilityStatus(true, permissions.allows(cap)));
        try testing.expectEqual(.unavailable, desktop.capabilityStatus(false, permissions.allows(cap)));
    }
}

test "availability depends on the active implementation as well as the grant" {
    const permissions: desktop.Permissions = .{ .window = true, .clipboard = true, .tray = true };
    const cases = [_]struct { cap: desktop.Capability, implemented: bool, status: desktop.CapabilityStatus }{
        .{ .cap = .window, .implemented = true, .status = .available },
        .{ .cap = .window_manage, .implemented = true, .status = .denied },
        .{ .cap = .clipboard, .implemented = true, .status = .available },
        .{ .cap = .clipboard_read, .implemented = true, .status = .denied },
        .{ .cap = .tray, .implemented = false, .status = .unavailable },
        .{ .cap = .tray, .implemented = true, .status = .available },
        .{ .cap = .file_dialog, .implemented = false, .status = .unavailable },
    };
    for (cases) |case| {
        try testing.expectEqual(case.status, desktop.capabilityStatus(case.implemented, permissions.allows(case.cap)));
    }
}

test "capability errors have stable codes and success has none" {
    try testing.expectEqual(null, desktop.capabilityCode(.available));
    try testing.expectEqualStrings("capability_unavailable", desktop.capabilityCode(.unavailable).?);
    try testing.expectEqualStrings(desktop.errorCode(error.PermissionDenied), desktop.capabilityCode(.denied).?);
}
