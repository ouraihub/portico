//! Native desktop services; capability grants are explicit and default to denied.
const std = @import("std");
const caps = @import("capability.zig");
const Error = @import("error.zig").Error;
const backend = @import("host.zig");
const windows = backend.windows;
const linux = backend.linux;
const linux_services = if (linux) @import("host/linux/services.zig") else void;
const native_clipboard = if (windows) @import("host/windows/clipboard.zig") else linux_services;
const NativePaths = @import("paths.zig").Paths;
const native_dialogs = if (windows) @import("host/windows/dialogs.zig") else linux_services;
pub const ShellState = if (windows) @import("host/windows/shell_events.zig").State else void;
const manifest = @import("manifest.zig");
const ShellAccess = struct {
    grants: caps.Permissions,
    state: ?*ShellState,

    fn get(self: ShellAccess, permission: caps.Permission) Error!*ShellState {
        if (!windows) return error.UnsupportedPlatform;
        if (!self.grants.allows(permission)) return error.PermissionDenied;
        return self.state orelse error.UnsupportedPlatform;
    }
};

pub const Services = struct {
    clipboard: Clipboard,
    dialogs: Dialogs,
    notifications: Notifications,
    tray: Tray,
    shortcuts: Shortcuts,
    paths: Paths,
    grants: caps.Permissions,

    /// Service objects are values. Use on the Runtime's UI thread; they do not own it.
    pub fn init(grants: caps.Permissions) Services {
        return withShell(grants, null);
    }

    /// Shell services borrow the Runtime and are valid only until run returns or deinit.
    pub fn withShell(grants: caps.Permissions, state: ?*ShellState) Services {
        const access: ShellAccess = .{ .grants = grants, .state = state };
        return .{
            .clipboard = .{ .grants = grants },
            .dialogs = .{ .granted = grants.file_dialog },
            .notifications = .{ .access = access },
            .tray = .{ .access = access },
            .shortcuts = .{ .access = access },
            .paths = .{ .grants = grants },
            .grants = grants,
        };
    }

    pub fn capabilities(self: Services) caps.Capabilities {
        return capabilitiesFor(self.grants);
    }
};

pub fn capabilitiesFor(grants: caps.Permissions) caps.Capabilities {
    var result: caps.Capabilities = .initFill(.unavailable);
    if (backend.available) {
        for ([_]caps.Capability{ .window, .clipboard, .clipboard_read, .paths, .file_dialog, .external_links }) |cap| {
            result.set(cap, caps.capabilityStatus(true, grants.allows(cap)));
        }
    }
    if (windows) {
        for ([_]caps.Capability{ .notifications, .tray, .shortcuts }) |cap| {
            result.set(cap, caps.capabilityStatus(true, grants.allows(cap)));
        }
    }
    return result;
}

pub const Clipboard = struct {
    grants: caps.Permissions,

    /// Borrows UTF-8 through return. The system clipboard owns its copy.
    pub fn write(self: Clipboard, text: []const u8) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.grants.clipboard) return error.PermissionDenied;
        try native_clipboard.writeText(text);
    }

    /// Returns caller-owned UTF-8 or null when the clipboard contains no text.
    pub fn read(self: Clipboard, allocator: std.mem.Allocator) Error!?[]u8 {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.grants.clipboard_read) return error.PermissionDenied;
        return native_clipboard.readText(allocator);
    }
};

pub const Paths = struct {
    grants: caps.Permissions,
    pub const Kind = enum { app_data, cache, logs };

    /// Native-only absolute path. Caller frees it. Never serialize it to a page.
    pub fn resolve(self: Paths, allocator: std.mem.Allocator, io: std.Io, app_id: []const u8, kind: Kind) Error![]u8 {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.grants.paths) return error.PermissionDenied;
        return switch (kind) {
            .app_data => NativePaths.appData(allocator, io, app_id),
            .cache => NativePaths.cache(allocator, io, app_id),
            .logs => NativePaths.logs(allocator, io, app_id),
        };
    }
};

pub const Dialogs = struct {
    granted: bool = false,
    pub const Kind = enum(u32) { open_file, save_file, select_folder };

    /// Call on the UI thread, outside WebView callbacks. Caller frees the path.
    /// Null means user cancellation. Selecting a path does not open or write it.
    pub fn pick(self: Dialogs, allocator: std.mem.Allocator, kind: Kind) Error!?[]u8 {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.granted) return error.PermissionDenied;
        return native_dialogs.pick(allocator, null, @backingInt(kind));
    }
};

pub const Notifications = struct {
    access: ShellAccess,

    /// Borrows display text through return; never pass credentials as display text.
    pub fn show(self: Notifications, title: []const u8, body: []const u8) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        const shell = try self.access.get(.notifications);
        if (!manifest.validText(title, 63) or !manifest.validText(body, 255)) return error.PlatformFailure;
        try shell.notify(title, body);
    }
};

pub const Tray = struct {
    access: ShellAccess,

    pub fn create(self: Tray, label: []const u8) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        const shell = try self.access.get(.tray);
        if (!manifest.validText(label, 127)) return error.PlatformFailure;
        try shell.trayCreate(label);
    }

    pub fn update(self: Tray, label: []const u8) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        const shell = try self.access.get(.tray);
        if (!manifest.validText(label, 127)) return error.PlatformFailure;
        try shell.trayUpdate(label);
    }

    pub fn destroy(self: Tray) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        try (try self.access.get(.tray)).trayDestroy();
    }
};

pub const Shortcuts = struct {
    access: ShellAccess,

    /// Windows MOD_* bits and virtual-key code. Does not collect keystrokes.
    pub fn register(self: Shortcuts, id: u32, modifiers: u32, key: u32) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        try (try self.access.get(.shortcuts)).register(id, modifiers, key);
    }

    pub fn unregister(self: Shortcuts, id: u32) Error!void {
        if (!windows) return error.UnsupportedPlatform;
        try (try self.access.get(.shortcuts)).unregister(id);
    }
};

extern "shell32" fn ShellExecuteW(?*anyopaque, [*:0]const u16, [*:0]const u16, ?[*:0]const u16, ?[*:0]const u16, c_int) callconv(.winapi) isize;

/// Only a configured, exact HTTPS target is sent to the OS. No WebView navigation.
pub fn openExternal(grants: caps.Permissions, approved: []const []const u8, url: []const u8) Error!void {
    if (!backend.available) return error.UnsupportedPlatform;
    if (!grants.external_links or !manifest.validExternalLink(url)) return error.PermissionDenied;
    for (approved) |target| {
        if (!std.mem.eql(u8, target, url)) continue;
        if (linux) return linux_services.openExternal(target);
        var storage: [2049]u16 = undefined;
        const length = std.unicode.utf8ToUtf16Le(storage[0..2048], target) catch return error.PlatformFailure;
        storage[length] = 0;
        const verb = std.unicode.utf8ToUtf16LeStringLiteral("open");
        if (ShellExecuteW(null, verb, storage[0..length :0].ptr, null, null, 1) <= 32) return error.PlatformFailure;
        return;
    }
    return error.PermissionDenied;
}
