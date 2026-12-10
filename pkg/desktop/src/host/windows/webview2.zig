//! Single-window WebView2 host. All operations run on the creating UI thread.
const std = @import("std");
const Window = @import("window.zig");
const win = @import("win32.zig");
const Error = @import("../../error.zig").Error;
const validAppId = @import("../../manifest.zig").validAppId;
const validEntry = @import("../../manifest.zig").validEntry;
const Paths = @import("paths.zig").Paths;
const Operation = @import("../../http_bridge.zig").Operation;

const Host = @This();
const Io = std.Io;
const timer_id = 1;
const timer_interval_ms = 50;
pub const pump = Window.pump;

extern fn portico_webview_probe([*]u16, usize) c_int;
extern fn portico_webview_start(
    win.HWND,
    [*:0]const u16,
    [*:0]const u16,
    bool,
    u16,
    ?[*:0]const u16,
    u16,
    u32,
    bool,
    [*]const Operation,
    usize,
    [*]const [*:0]const u16,
    usize,
) ?*anyopaque;
extern fn portico_webview_update(*anyopaque) c_int;
extern fn portico_webview_begin_close(*anyopaque) bool;
extern fn portico_webview_stop(*anyopaque) c_int;
extern fn portico_webview_shell_event(*anyopaque, u32, u32) void;
extern "user32" fn SetTimer(win.HWND, usize, u32, ?*const anyopaque) callconv(.winapi) usize;
extern "user32" fn KillTimer(win.HWND, usize) callconv(.winapi) i32;

allocator: std.mem.Allocator,
io: Io,
window: Window,
profile: [:0]u16,
version: []u8,
entry: []const u8,
timeout_ms: u32,
permissions: @import("../../capability.zig").Permissions,
http_operations: []const Operation,
documents: []const [*:0]const u16,
startup: ?[:0]u16 = null,
credential: [64:0]u16 = @splat(0),
view: ?*anyopaque = null,
start_deadline: Io.Clock.Timestamp = undefined,
close_deadline: ?Io.Clock.Timestamp = null,
status: enum { created, waiting, ready, stopped } = .created,
failure: ?Error = null,

/// Detects the Evergreen Runtime before creating a window, then owns a hidden HWND.
/// Borrow `opts` only for this call. Keep `self` at the same address until deinit.
pub fn init(self: *Host, proc: std.process.Init, opts: Window.Options, serial: u64) Error!void {
    if (!validAppId(opts.app_id) or opts.frontend.navigation_timeout_ms == 0)
        return error.PlatformFailure;
    if (opts.security.allow_external_navigation or opts.security.allow_new_windows or
        opts.security.devtools or !validEntry(opts.frontend.entry)) return error.SourceDenied;
    const allocator = proc.gpa;
    var wide_version: [128]u16 = @splat(0);
    switch (portico_webview_probe(&wide_version, wide_version.len)) {
        0 => {},
        1 => return error.RuntimeMissing,
        else => return error.PlatformFailure,
    }
    const end = std.mem.indexOfScalar(u16, &wide_version, 0) orelse return error.PlatformFailure;
    const version = std.unicode.utf16LeToUtf8Alloc(allocator, wide_version[0..end]) catch
        return error.PlatformFailure;
    errdefer allocator.free(version);

    const path = try Paths.webviewData(allocator, proc.io, opts.app_id);
    defer allocator.free(path);
    const profile = std.unicode.wtf8ToWtf16LeAllocZ(allocator, path) catch
        return error.PlatformFailure;
    errdefer allocator.free(profile);
    const entry = allocator.dupe(u8, opts.frontend.entry) catch return error.PlatformFailure;
    errdefer allocator.free(entry);
    for (opts.frontend.documents) |wide| {
        const doc = std.unicode.utf16LeToUtf8Alloc(allocator, std.mem.span(wide)) catch return error.SourceDenied;
        defer allocator.free(doc);
        const wildcard = std.mem.endsWith(u8, doc, "/*");
        const document_path = if (wildcard) doc[0 .. doc.len - 1] else doc;
        if (!validEntry(document_path) or (wildcard and document_path.len == 1)) return error.SourceDenied;
    }

    self.* = .{
        .allocator = allocator,
        .io = proc.io,
        .window = undefined,
        .profile = profile,
        .version = version,
        .entry = entry,
        .timeout_ms = opts.frontend.navigation_timeout_ms,
        .permissions = opts.permissions,
        .http_operations = opts.http_operations,
        .documents = opts.frontend.documents,
    };
    try self.window.createNumbered(allocator, opts, serial);
    self.window.external_links = opts.external_links;
}

/// Borrow the detected runtime version until deinit.
pub fn runtimeVersion(self: *const Host) []const u8 {
    return self.version;
}

/// Starts a static, application-owned document without enabling the bridge.
pub fn startStatic(self: *Host, html: []const u8) Error!void {
    if (html.len == 0 or html.len > 2 * 1024 * 1024 or std.mem.findScalar(u8, html, 0) != null)
        return error.PlatformFailure;
    try self.startDocument(html, true, 0, null, 0);
}

/// Open the application entry on the actual bound IPv4 loopback port.
/// The listener and the native capability must remain alive through this call.
/// Nonzero observer_port is for the isolated transport acceptance fixture.
pub fn start(self: *Host, port: u16, token: *const [64]u8, observer_port: u16) Error!void {
    if (port == 0) return error.SourceDenied;
    if (self.status != .created or self.window.closing) return error.WindowClosed;
    errdefer std.crypto.secureZero(u16, &self.credential);
    for (token, 0..) |byte, i| {
        if (!std.ascii.isHex(byte)) return error.SourceDenied;
        self.credential[i] = byte;
    }
    try self.startLoopback(port, &self.credential, observer_port);
}

pub fn startDevServer(self: *Host, port: u16) Error!void {
    try self.startLoopback(port, null, 0);
}

fn startLoopback(self: *Host, port: u16, token: ?[*:0]const u16, observer_port: u16) Error!void {
    if (port == 0) return error.SourceDenied;
    var buf: [2080]u8 = undefined;
    const url = std.fmt.bufPrint(&buf, "http://127.0.0.1:{d}{s}", .{ port, self.entry }) catch
        return error.PlatformFailure;
    try self.startDocument(url, false, port, token, observer_port);
}

fn startDocument(
    self: *Host,
    document: []const u8,
    embedded: bool,
    port: u16,
    token: ?[*:0]const u16,
    observer_port: u16,
) Error!void {
    if (self.status != .created or self.window.closing) return error.WindowClosed;
    const wide = std.unicode.utf8ToUtf16LeAllocZ(self.allocator, document) catch
        return error.PlatformFailure;
    errdefer self.allocator.free(wide);
    const hwnd = self.window.hwnd orelse return error.WindowClosed;
    if (SetTimer(hwnd, timer_id, timer_interval_ms, null) == 0) return error.PlatformFailure;
    errdefer _ = KillTimer(hwnd, timer_id);
    self.view = portico_webview_start(
        hwnd,
        self.profile.ptr,
        wide.ptr,
        embedded,
        port,
        token,
        observer_port,
        @import("../../capability.zig").grantMask(self.permissions),
        self.permissions.window,
        self.http_operations.ptr,
        self.http_operations.len,
        self.documents.ptr,
        self.documents.len,
    ) orelse
        return error.PlatformFailure;
    self.startup = wide;
    self.status = .waiting;
    self.start_deadline = .fromNow(self.io, .{
        .clock = .awake,
        .raw = .fromMilliseconds(self.timeout_ms),
    });
    _ = win.ShowWindow(hwnd, self.window.show_command);
}

pub fn update(self: *Host) void {
    if (self.window.closing) return;
    const state = portico_webview_update(self.view orelse return);
    if (state == 1) {
        self.status = .ready;
    } else if (state == 2 or self.start_deadline.durationFromNow(self.io).raw.nanoseconds <= 0) {
        self.failure = error.PlatformFailure;
        self.window.closing = true;
    }
}

pub fn emitShell(self: *Host, action: @import("shell_events.zig").Action) void {
    if (self.window.closing or self.status != .ready) return;
    const view = self.view orelse return;
    switch (action) {
        .show => if (self.permissions.tray) portico_webview_shell_event(view, 0, 0),
        .notification => if (self.permissions.notifications) portico_webview_shell_event(view, 1, 0),
        .shortcut => |id| if (self.permissions.shortcuts) portico_webview_shell_event(view, 2, id),
        .exit => {},
    }
}

/// Give the outgoing document one bounded chance to observe the advisory event.
pub fn readyToClose(self: *Host) bool {
    if (self.close_deadline) |deadline| return deadline.durationFromNow(self.io).raw.nanoseconds <= 0;
    if (self.failure != null or self.window.hwnd == null) return true;
    const view = self.view orelse return true;
    if (!portico_webview_begin_close(view)) return true;
    self.close_deadline = .fromNow(self.io, .{ .clock = .awake, .raw = .fromMilliseconds(100) });
    return false;
}

pub fn close(self: *Host) ?Error {
    self.window.closing = true;
    if (self.view) |view| {
        self.view = null;
        if (self.window.hwnd) |hwnd| _ = KillTimer(hwnd, timer_id);
        if (portico_webview_stop(view) == 2) self.failure = error.PlatformFailure;
    }
    std.crypto.secureZero(u16, &self.credential);
    if (self.startup) |wide| self.allocator.free(wide);
    self.startup = null;
    self.status = .stopped;
    return self.failure;
}

/// Frees this host after run, or without running. Call once after successful init.
pub fn deinit(self: *Host) void {
    _ = self.close();
    self.window.deinit();
    self.allocator.free(self.profile);
    self.allocator.free(self.version);
    self.allocator.free(self.entry);
    self.* = undefined;
}
