//! Platform-neutral options for the single-window desktop host.

/// HTTP navigation uses the origin supplied by the application's composition root.
pub const Frontend = struct {
    /// Same-origin entry path, backed by application routes rather than a disk directory.
    entry: []const u8 = "/",
    /// Initial navigation timeout in milliseconds.
    navigation_timeout_ms: u32 = 15_000,
};

/// Host policy. An enabled flag is not a grant of API or bridge privileges.
pub const Security = struct {
    allow_external_navigation: bool = false,
    allow_new_windows: bool = false,
    devtools: bool = false,
};

/// The caller owns all strings and keeps them valid until host deinitialization.
/// Pass options on the UI thread; the host borrows them, and does not own the
/// application server. Host operations report `desktop.Error` for platform failures.
pub const Options = struct {
    /// Stable ASCII application ID, bounded in length and without path separators.
    app_id: []const u8,
    title: []const u8 = "Portico",
    width: u32 = 1100,
    height: u32 = 760,
    min_width: u32 = 640,
    min_height: u32 = 480,
    resizable: bool = true,
    decorations: bool = true,
    center: bool = true,
    frontend: Frontend = .{},
    security: Security = .{},
};
