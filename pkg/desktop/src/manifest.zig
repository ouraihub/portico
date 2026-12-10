//! Platform-neutral desktop declarations. No runtime, host, or filesystem access.
const std = @import("std");
const options = @import("options.zig");
const capability = @import("capability.zig");

pub const Manifest = struct {
    id: []const u8,
    name: []const u8,
    display_name: []const u8,
    version: []const u8,
    windows: []const WindowSpec = &.{},
    frontend: options.Frontend = .{},
    permissions: capability.Permissions = .{},
    security: options.Security = .{},
    external_links: []const []const u8 = &.{},
    icons: []const Icon = &.{},
    /// Intended release targets, not a statement of host availability.
    targets: []const Target = &.{},

    /// Borrow the release metadata from this manifest; no paths are resolved.
    pub fn packageMetadata(self: Manifest) PackageMetadata {
        return .{
            .app_id = self.id,
            .display_name = self.display_name,
            .version = self.version,
            .icons = self.icons,
            .targets = self.targets,
        };
    }
};

pub const WindowSpec = struct {
    label: []const u8,
    title: []const u8,
    width: u32 = 1100,
    height: u32 = 760,
    min_width: u32 = 640,
    min_height: u32 = 480,
    resizable: bool = true,
    decorations: bool = true,
    restore_state: bool = false,
    frontend_entry: []const u8 = "/",
};

pub const Icon = struct {
    /// Portable path relative to the package source, with forward slashes.
    path: []const u8,
};

pub const Target = enum { windows_x86_64, macos_aarch64, macos_x86_64, linux_x86_64 };

pub const PackageMetadata = struct {
    app_id: []const u8,
    display_name: []const u8,
    version: []const u8,
    icons: []const Icon,
    targets: []const Target,
};

/// Validates declarations only. The application must register the frontend
/// routes; the packager must resolve icons under its own source root.
pub fn validateManifest(comptime manifest: Manifest, comptime declared_bridge_permissions: []const capability.Permission) void {
    comptime {
        @setEvalBranchQuota(100_000);
        if (!validAppId(manifest.id))
            @compileError("desktop manifest: invalid app id");
        if (!validText(manifest.name, 128))
            @compileError("desktop manifest: invalid app name");
        if (!validText(manifest.display_name, 128))
            @compileError("desktop manifest: invalid display name");
        if (!validVersion(manifest.version))
            @compileError("desktop manifest: invalid version");
        if (!validEntry(manifest.frontend.entry))
            @compileError("desktop manifest: invalid frontend entry");

        // ponytail: declaration lists are small; use a set if they grow large.
        for (manifest.windows, 0..) |window, i| {
            if (!validIdentifier(window.label, 64))
                @compileError("desktop manifest: invalid window label");
            for (manifest.windows[0..i]) |prior| {
                if (std.ascii.eqlIgnoreCase(prior.label, window.label))
                    @compileError("desktop manifest: duplicate window label");
            }
            if (!validText(window.title, 256))
                @compileError("desktop manifest: invalid window title");
            if (!validEntry(window.frontend_entry))
                @compileError("desktop manifest: invalid window frontend entry");
        }

        // A grant for shell.openExternal does not grant WebView navigation.
        if (manifest.security.allow_external_navigation)
            @compileError("desktop manifest: external WebView navigation must stay disabled");
        for (manifest.external_links) |link| {
            if (!manifest.permissions.external_links or !validExternalLink(link))
                @compileError("desktop manifest: invalid external link policy");
        }
        for (declared_bridge_permissions) |permission| {
            if (!manifest.permissions.allows(permission))
                @compileError("desktop manifest: bridge permission not granted: " ++ @tagName(permission));
        }

        for (manifest.icons) |icon| {
            if (!validIconPath(icon.path))
                @compileError("desktop manifest: invalid icon path");
        }
        var targets: std.EnumSet(Target) = .empty;
        for (manifest.targets) |target| {
            if (targets.contains(target)) @compileError("desktop manifest: duplicate package target");
            targets.insert(target);
        }
    }
}

pub fn validExternalLink(url: []const u8) bool {
    const prefix = "https://";
    if (url.len > 2048 or !std.mem.startsWith(u8, url, prefix)) return false;
    for (url) |c| if (c <= 32 or c >= 127 or c == '\\') return false;
    const remainder = url[prefix.len..];
    const host = remainder[0..(std.mem.indexOfAny(u8, remainder, "/?#") orelse remainder.len)];
    if (host.len == 0 or !std.ascii.isAlphanumeric(host[0]) or !std.ascii.isAlphanumeric(host[host.len - 1])) return false;
    for (host) |c| if (!std.ascii.isAlphanumeric(c) and c != '.' and c != '-') return false;
    return true;
}

pub fn validText(value: []const u8, max: usize) bool {
    if (value.len > max or std.mem.trim(u8, value, " ").len == 0) return false;
    const view = std.unicode.Utf8View.init(value) catch return false;
    var it = view.iterator();
    while (it.nextCodepoint()) |cp| {
        if (cp < 0x20 or (cp >= 0x7f and cp <= 0x9f)) return false;
    }
    return true;
}

fn validVersion(value: []const u8) bool {
    if (value.len == 0 or value.len > 64 or !std.ascii.isAlphanumeric(value[0])) return false;
    for (value) |c| {
        if (!std.ascii.isAlphanumeric(c) and c != '.' and c != '-' and c != '+') return false;
    }
    return true;
}

/// App IDs are safe as one portable directory component.
pub fn validAppId(value: []const u8) bool {
    return validIdentifier(value, 128);
}

pub fn validIdentifier(value: []const u8, max: usize) bool {
    if (value.len == 0 or value.len > max or !std.ascii.isAlphanumeric(value[0])) return false;
    return portableComponent(value);
}

fn isUnreserved(c: u8) bool {
    return std.ascii.isAlphanumeric(c) or c == '-' or c == '_' or c == '.' or c == '~';
}

fn portableComponent(value: []const u8) bool {
    if (value.len == 0 or value[value.len - 1] == '.') return false;
    for (value) |c| {
        if (!isUnreserved(c) or c == '~') return false;
    }
    // Device names remain reserved on Windows even with an extension.
    const stem = value[0 .. std.mem.indexOfScalar(u8, value, '.') orelse value.len];
    for ([_][]const u8{ "con", "prn", "aux", "nul" }) |reserved| {
        if (std.ascii.eqlIgnoreCase(stem, reserved)) return false;
    }
    if (stem.len == 4 and std.ascii.isDigit(stem[3]) and
        (std.ascii.eqlIgnoreCase(stem[0..3], "com") or std.ascii.eqlIgnoreCase(stem[0..3], "lpt"))) return false;
    return true;
}

fn validIconPath(path: []const u8) bool {
    if (path.len > 240) return false;
    var parts = std.mem.splitScalar(u8, path, '/');
    while (parts.next()) |part| {
        if (!portableComponent(part)) return false;
    }
    return true;
}

/// Accepts canonical application entry paths, excluding the API namespace.
pub fn validEntry(path: []const u8) bool {
    if (path.len == 0 or path.len > 2048 or path[0] != '/') return false;
    if (path.len == 1) return true;
    // Only report canonical same-origin route paths. No query, fragment,
    // escaping, backslashes, or segments that the WebView could normalize.
    const end = path.len - @intFromBool(path[path.len - 1] == '/');
    var parts = std.mem.splitScalar(u8, path[1..end], '/');
    if (std.ascii.eqlIgnoreCase(parts.peek().?, "api")) return false;
    while (parts.next()) |part| {
        if (part.len == 0) return false;
        if (std.mem.eql(u8, part, ".") or std.mem.eql(u8, part, "..")) return false;
        for (part) |c| {
            if (!isUnreserved(c)) return false;
        }
    }
    return true;
}
