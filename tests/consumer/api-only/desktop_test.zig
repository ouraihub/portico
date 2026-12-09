const std = @import("std");
const desktop = @import("portico_desktop");

const options: desktop.Options = .{
    .app_id = "org.portico.fixture",
    .frontend = .{ .entry = "/workbench" },
};

test "an independent desktop consumer gets the documented safe error codes" {
    const cases = .{
        .{ error.UnsupportedPlatform, "unsupported_platform" },
        .{ error.RuntimeMissing, "runtime_missing" },
        .{ error.PermissionDenied, "permission_denied" },
        .{ error.SourceDenied, "source_denied" },
        .{ error.WindowClosed, "window_closed" },
        .{ error.PlatformFailure, "platform_failure" },
    };
    inline for (cases) |case| {
        try std.testing.expectEqualStrings(case[1], desktop.errorCode(case[0]));
    }
    try std.testing.expect(!options.security.devtools);
    try std.testing.expect(!options.security.allow_external_navigation);
    try std.testing.expect(!options.security.allow_new_windows);
}
