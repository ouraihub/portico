//! Desktop errors at the host boundary, independent of OS or WebView diagnostics.

/// Stable host failure categories. Do not forward backend error text to a page.
pub const Error = error{
    UnsupportedPlatform,
    RuntimeMissing,
    PermissionDenied,
    SourceDenied,
    WindowClosed,
    PlatformFailure,
    ShortcutConflict,
};

/// Stable wire code backed by static memory. Contains no backend diagnostics.
pub fn errorCode(err: Error) []const u8 {
    return switch (err) {
        error.UnsupportedPlatform => "unsupported_platform",
        error.RuntimeMissing => "runtime_missing",
        error.PermissionDenied => "permission_denied",
        error.SourceDenied => "source_denied",
        error.WindowClosed => "window_closed",
        error.PlatformFailure => "platform_failure",
        error.ShortcutConflict => "shortcut_conflict",
    };
}
