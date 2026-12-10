const std = @import("std");
const Error = @import("../../error.zig").Error;

extern fn portico_linux_clipboard_write([*]const u8, c_int) c_int;
extern fn portico_linux_clipboard_read(*?[*:0]u8) c_int;
extern fn portico_linux_dialog_pick(?*anyopaque, u32, *?[*:0]u8) c_int;
extern fn portico_linux_open_external([*:0]const u8) c_int;
extern fn g_free(?*anyopaque) void;

/// Call on GTK's UI thread. GTK copies the bytes before returning.
pub fn writeText(text: []const u8) Error!void {
    if (std.mem.findScalar(u8, text, 0) != null or !std.unicode.utf8ValidateSlice(text)) return error.PlatformFailure;
    const length = std.math.cast(c_int, text.len) orelse return error.PlatformFailure;
    if (portico_linux_clipboard_write(if (text.len == 0) "" else text.ptr, length) == 0) return error.PlatformFailure;
}

pub fn readText(allocator: std.mem.Allocator) Error!?[]u8 {
    var text: ?[*:0]u8 = null;
    if (portico_linux_clipboard_read(&text) == 0) return error.PlatformFailure;
    return copyUtf8(allocator, text);
}

/// The optional parent is a GtkWindow*. Call on GTK's UI thread; the nested
/// main loop can dispatch events until the user chooses a native local path.
pub fn pick(allocator: std.mem.Allocator, parent: ?*anyopaque, kind: u32) Error!?[]u8 {
    var path: ?[*:0]u8 = null;
    if (portico_linux_dialog_pick(parent, kind, &path) == 0) return error.PlatformFailure;
    return copyUtf8(allocator, path);
}

fn copyUtf8(allocator: std.mem.Allocator, value: ?[*:0]u8) Error!?[]u8 {
    const ptr = value orelse return null;
    defer g_free(@ptrCast(ptr));
    const text = std.mem.span(ptr);
    if (text.len > 1024 * 1024 or !std.unicode.utf8ValidateSlice(text)) return error.PlatformFailure;
    return allocator.dupe(u8, text) catch return error.PlatformFailure;
}

/// `target` was already validated and matched against the shared allowlist.
pub fn openExternal(target: []const u8) Error!void {
    var buffer: [2049]u8 = undefined;
    const uri = std.mem.printSentinel(&buffer, "{s}", .{target}, 0) catch return error.PlatformFailure;
    if (portico_linux_open_external(uri.ptr) == 0) return error.PlatformFailure;
}
