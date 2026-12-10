const std = @import("std");
const win = @import("win32.zig");
const Error = @import("../../error.zig").Error;

const result_ok = 0;
const result_cancelled = 1;

extern fn portico_dialog_pick(
    owner: ?win.HWND,
    kind: u32,
    path: *?[*:0]u16,
    length: *u32,
) c_int;
extern fn portico_dialog_free(path: [*:0]const u16) void;

/// Opens a native single-selection file or folder dialog. The returned UTF-8
/// path is allocator-owned; null means that the user canceled the dialog.
pub fn pick(allocator: std.mem.Allocator, owner: ?win.HWND, kind: u32) Error!?[]u8 {
    var wide: ?[*:0]u16 = null;
    var length: u32 = 0;
    const result = portico_dialog_pick(owner, kind, &wide, &length);
    if (result == result_cancelled) return null;
    if (result != result_ok or wide == null) return error.PlatformFailure;
    defer portico_dialog_free(wide.?);

    return std.unicode.utf16LeToUtf8Alloc(allocator, wide.?[0..length]) catch return error.PlatformFailure;
}
