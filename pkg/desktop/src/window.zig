pub const WindowSpec = @import("manifest.zig").WindowSpec;

/// IDs are scoped to one Runtime and are never reused within it.
pub const WindowId = enum(u64) { primary = 0, _ };

/// Snapshot; label is borrowed until this window closes.
pub const Window = struct {
    id: WindowId,
    label: []const u8,
    ready: bool,
};
