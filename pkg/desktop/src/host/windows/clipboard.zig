const std = @import("std");
const win = @import("win32.zig");
const Error = @import("../../error.zig").Error;

extern "user32" fn OpenClipboard(?win.HWND) callconv(.winapi) i32;
extern "user32" fn CloseClipboard() callconv(.winapi) i32;
extern "user32" fn EmptyClipboard() callconv(.winapi) i32;
extern "user32" fn SetClipboardData(u32, win.HANDLE) callconv(.winapi) ?win.HANDLE;
extern "user32" fn IsClipboardFormatAvailable(u32) callconv(.winapi) i32;
extern "user32" fn GetClipboardData(u32) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn GlobalAlloc(u32, usize) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn GlobalLock(win.HANDLE) callconv(.winapi) ?[*]u16;
extern "kernel32" fn GlobalUnlock(win.HANDLE) callconv(.winapi) i32;
extern "kernel32" fn GlobalFree(win.HANDLE) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn GlobalSize(win.HANDLE) callconv(.winapi) usize;
extern "kernel32" fn GetLastError() callconv(.winapi) u32;
extern "kernel32" fn Sleep(u32) callconv(.winapi) void;

const unicode_text = 13;
const max_read_units = 1024 * 1024;

fn open(hwnd: ?win.HWND) Error!void {
    // Clipboard listeners may take the next lock immediately after a write.
    // Keep synchronous callers (including the UI thread) bounded to 25 ms.
    for (0..6) |attempt| {
        if (OpenClipboard(hwnd) != 0) return;
        if (GetLastError() != 5 or attempt == 5) return error.PlatformFailure;
        Sleep(5);
    }
    unreachable;
}

pub fn readText(allocator: std.mem.Allocator) Error!?[]u8 {
    try open(null);
    defer _ = CloseClipboard();
    if (IsClipboardFormatAvailable(unicode_text) == 0) return null;
    const handle = GetClipboardData(unicode_text) orelse return error.PlatformFailure;
    const units = @min(GlobalSize(handle) / @sizeOf(u16), max_read_units + 1);
    const wide = GlobalLock(handle) orelse return error.PlatformFailure;
    defer _ = GlobalUnlock(handle);
    const end = std.mem.indexOfScalar(u16, wide[0..units], 0) orelse return error.PlatformFailure;
    return std.unicode.utf16LeToUtf8Alloc(allocator, wide[0..end]) catch return error.PlatformFailure;
}

/// Native application service: a temporary owner on the calling thread avoids
/// synchronizing with the UI thread while a bridge request is in flight.
pub fn writeText(text: []const u8) Error!void {
    const instance = win.GetModuleHandleW(null) orelse return error.PlatformFailure;
    const hwnd = win.CreateWindowExW(0, std.unicode.utf8ToUtf16LeStringLiteral("STATIC"), std.unicode.utf8ToUtf16LeStringLiteral(""), 0, 0, 0, 0, 0, @ptrFromInt(@as(usize, @bitCast(@as(isize, -3)))), null, instance, null) orelse return error.PlatformFailure;
    defer _ = win.DestroyWindow(hwnd);
    try write(hwnd, text);
}

/// Write UTF-8 text on the owning window's UI thread. Does not retain text.
pub fn write(hwnd: win.HWND, text: []const u8) Error!void {
    if (std.mem.findScalar(u8, text, 0) != null or !std.unicode.utf8ValidateSlice(text))
        return error.PlatformFailure;
    const units = std.unicode.calcUtf16LeLen(text) catch return error.PlatformFailure;
    const bytes = std.math.mul(usize, units + 1, @sizeOf(u16)) catch return error.PlatformFailure;
    const memory = GlobalAlloc(2, bytes) orelse return error.PlatformFailure; // GMEM_MOVEABLE
    errdefer _ = GlobalFree(memory);
    {
        const wide = GlobalLock(memory) orelse return error.PlatformFailure;
        defer _ = GlobalUnlock(memory);
        const count = std.unicode.utf8ToUtf16Le(wide[0..units], text) catch unreachable;
        wide[count] = 0;
    }
    try open(hwnd);
    defer _ = CloseClipboard();
    if (EmptyClipboard() == 0 or SetClipboardData(unicode_text, memory) == null)
        return error.PlatformFailure;
}
