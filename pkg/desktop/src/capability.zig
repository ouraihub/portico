//! A grant does not tell us whether the active host implements a capability.
const desktop_error = @import("error.zig");

pub const Capability = enum {
    window,
    window_manage,
    clipboard,
    clipboard_read,
    file_dialog,
    notifications,
    tray,
    shortcuts,
    external_links,
    paths,
};

/// Static bridge metadata; not a command or a dispatch table.
pub const Permission = Capability;

pub const Permissions = struct {
    /// Operate on the calling window only.
    window: bool = false,
    window_manage: bool = false,
    /// Write access does not grant access to clipboard contents.
    clipboard: bool = false,
    clipboard_read: bool = false,
    file_dialog: bool = false,
    notifications: bool = false,
    tray: bool = false,
    shortcuts: bool = false,
    external_links: bool = false,
    /// Non-sensitive directory summaries, not filesystem access.
    paths: bool = false,

    pub fn allows(self: Permissions, permission: Permission) bool {
        return switch (permission) {
            inline else => |tag| @field(self, @tagName(tag)),
        };
    }
};

pub const CapabilityStatus = enum { available, unavailable, denied };
pub const Capabilities = @import("std").EnumArray(Capability, CapabilityStatus);

/// Compact internal representation for the native host boundary.
pub fn grantMask(grants: Permissions) u32 {
    var mask: u32 = 0;
    inline for (@import("std").enums.values(Capability)) |cap| {
        if (grants.allows(cap)) mask |= @as(u32, 1) << @backingInt(cap);
    }
    return mask;
}

pub fn grantsFromMask(mask: u32) Permissions {
    var grants: Permissions = .{};
    inline for (@import("std").enums.values(Capability)) |cap| {
        @field(grants, @tagName(cap)) = mask & (@as(u32, 1) << @backingInt(cap)) != 0;
    }
    return grants;
}

/// `implemented` describes the active backend, not the target OS. `allowed`
/// combines the manifest grant and any stricter runtime policy.
pub fn capabilityStatus(implemented: bool, allowed: bool) CapabilityStatus {
    if (!implemented) return .unavailable;
    return if (allowed) .available else .denied;
}

/// Static wire failure code, never platform diagnostics. Success has no error code.
pub fn capabilityCode(status: CapabilityStatus) ?[]const u8 {
    return switch (status) {
        .available => null,
        .unavailable => "capability_unavailable",
        .denied => desktop_error.errorCode(error.PermissionDenied),
    };
}
