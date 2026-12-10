const std = @import("std");
const Window = @import("desktop_window").Window;

const Rect = extern struct { left: i32, top: i32, right: i32, bottom: i32 };
const Point = extern struct { x: i32, y: i32 };
const MinMaxInfo = extern struct {
    reserved: Point,
    max_size: Point,
    max_position: Point,
    min_track_size: Point,
    max_track_size: Point,
};
const HWND = std.os.windows.HWND;
extern "user32" fn SendMessageW(HWND, u32, usize, isize) callconv(.winapi) isize;
extern "user32" fn GetWindowRect(HWND, *Rect) callconv(.winapi) i32;
extern "user32" fn GetDpiForWindow(HWND) callconv(.winapi) u32;
extern "user32" fn AdjustWindowRectExForDpi(*Rect, u32, i32, u32, u32) callconv(.winapi) i32;

pub fn main(init: std.process.Init) !void {
    const args = try init.minimal.args.toSlice(init.arena.allocator());
    const synthetic_dpi = args.len == 2 and std.mem.eql(u8, args[1], "--synthetic-dpi");
    if (args.len > 1 and !synthetic_dpi) return error.InvalidArgument;
    var window: Window = undefined;
    const opts: Window.Options = .{
        .app_id = "portico-window-smoke",
        .title = "Portico Window Smoke",
    };
    try window.create(init.gpa, opts);
    defer window.deinit();
    const hwnd = window.hwnd orelse return error.WindowClosed;
    try verifyMinimum(hwnd, window.style, opts);
    if (synthetic_dpi) try verifyDpiRect(hwnd);
    try window.run();
}

fn verifyDpiRect(hwnd: HWND) !void {
    // Exercise WM_DPICHANGED's suggested bounds, not a real monitor transition.
    const expected: Rect = .{ .left = 100, .top = 100, .right = 1000, .bottom = 760 };
    _ = SendMessageW(hwnd, 0x02e0, (144 << 16) | 144, @bitCast(@intFromPtr(&expected)));
    var actual: Rect = undefined;
    if (GetWindowRect(hwnd, &actual) == 0 or !std.meta.eql(expected, actual))
        return error.DpiSuggestedRectNotApplied;
}

fn verifyMinimum(hwnd: HWND, style: u32, opts: Window.Options) !void {
    const dpi = GetDpiForWindow(hwnd);
    var expected: Rect = .{
        .left = 0,
        .top = 0,
        .right = @intCast((opts.min_width * dpi + 48) / 96),
        .bottom = @intCast((opts.min_height * dpi + 48) / 96),
    };
    if (AdjustWindowRectExForDpi(&expected, style, 0, 0, dpi) == 0)
        return error.MinimumSizeCalculationFailed;

    var info: MinMaxInfo = std.mem.zeroes(MinMaxInfo);
    _ = SendMessageW(hwnd, 0x0024, 0, @bitCast(@intFromPtr(&info)));
    if (info.min_track_size.x != expected.right - expected.left or
        info.min_track_size.y != expected.bottom - expected.top)
        return error.MinimumSizeNotApplied;
}
