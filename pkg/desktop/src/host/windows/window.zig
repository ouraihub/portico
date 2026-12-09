//! Single top-level Win32 window. Keep this object at a stable address until
//! deinit; only the static requestClose(HWND) may be called off the UI thread.
const std = @import("std");
const win = @import("win32.zig");
pub const Options = @import("desktop_options").Options;
const Error = @import("desktop_error").Error;
const Window = @This();

const class_name = std.unicode.utf8ToUtf16LeStringLiteral("Portico.Desktop.Host.Window");
const position_flags = win.SWP_NOZORDER | win.SWP_NOACTIVATE;

hwnd: ?win.HWND = null,
instance: win.HINSTANCE,
previous_dpi_context: win.HANDLE,
style: u32,
min_width: u32,
min_height: u32,
closing: bool = false,
pumping: bool = false,
child: ?win.HWND = null,

/// Creates a hidden window on the calling thread. Dimensions are client DIPs.
/// The caller must deinit after success, even if run is never called.
pub fn create(self: *Window, allocator: std.mem.Allocator, opts: Options) Error!void {
    // Custom chrome (including hit testing) is not part of the native host.
    if (!opts.decorations) return error.UnsupportedPlatform;
    const title = std.unicode.utf8ToUtf16LeAllocZ(allocator, opts.title) catch
        return error.PlatformFailure;
    defer allocator.free(title);

    if (win.CoInitializeEx(null, 2) < 0) return error.PlatformFailure; // COINIT_APARTMENTTHREADED
    errdefer win.CoUninitialize();
    const dpi_context = win.SetThreadDpiAwarenessContext(
        win.DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2,
    ) orelse return error.PlatformFailure;
    errdefer _ = win.SetThreadDpiAwarenessContext(dpi_context);

    const instance = win.GetModuleHandleW(null) orelse return error.PlatformFailure;
    const cursor = win.LoadCursorW(null, @ptrFromInt(32512)) orelse return error.PlatformFailure; // IDC_ARROW
    if (win.RegisterClassW(&.{
        .instance = instance,
        .cursor = cursor,
        .proc = wndProc,
        .class_name = class_name,
    }) == 0) return error.PlatformFailure;
    errdefer _ = win.UnregisterClassW(class_name, instance);

    self.* = .{
        .instance = instance,
        .previous_dpi_context = dpi_context,
        .style = if (opts.resizable)
            win.WS_OVERLAPPEDWINDOW
        else
            win.WS_OVERLAPPEDWINDOW & ~@as(u32, win.WS_THICKFRAME | win.WS_MAXIMIZEBOX),
        .min_width = opts.min_width,
        .min_height = opts.min_height,
    };
    const hwnd = win.CreateWindowExW(
        0,
        class_name,
        title.ptr,
        self.style,
        win.CW_USEDEFAULT,
        win.CW_USEDEFAULT,
        win.CW_USEDEFAULT,
        win.CW_USEDEFAULT,
        null,
        null,
        instance,
        self,
    ) orelse return error.PlatformFailure;
    errdefer _ = win.DestroyWindow(hwnd);

    const size = self.outerSize(
        @max(opts.width, opts.min_width),
        @max(opts.height, opts.min_height),
        win.GetDpiForWindow(hwnd),
    ) orelse return error.PlatformFailure;
    var flags: u32 = position_flags;
    var x: i32 = 0;
    var y: i32 = 0;
    if (opts.center) {
        var monitor: win.MonitorInfo = .{};
        if (win.GetMonitorInfoW(win.MonitorFromWindow(hwnd, 2), &monitor) == 0) return error.PlatformFailure;
        const work = monitor.work;
        x = work.left + @divTrunc(@max(0, work.right - work.left - size.x), 2);
        y = work.top + @divTrunc(@max(0, work.bottom - work.top - size.y), 2);
    } else flags |= win.SWP_NOMOVE;
    if (win.SetWindowPos(hwnd, null, x, y, size.x, size.y, flags) == 0) return error.PlatformFailure;
}

/// Shows the window and pumps thread messages until WM_QUIT. The HWND remains
/// alive after WM_CLOSE, so the caller can tear down child resources first.
pub fn run(self: *Window) Error!void {
    const hwnd = self.hwnd orelse return error.WindowClosed;
    if (self.closing) return;
    self.pumping = true;
    defer self.pumping = false;
    _ = win.ShowWindow(hwnd, 5); // SW_SHOW
    var msg: win.Message = undefined;
    while (true) {
        switch (win.GetMessageW(&msg, null, 0, 0)) {
            -1 => return error.PlatformFailure,
            0 => return,
            else => {
                _ = win.TranslateMessage(&msg);
                _ = win.DispatchMessageW(&msg);
            },
        }
    }
}

/// May post from another thread using a captured HWND. Stop/join posters
/// before window destruction; do not read mutable Window state off-thread.
pub fn requestClose(hwnd: win.HWND) Error!void {
    if (win.PostMessageW(hwnd, win.WM_CLOSE, 0, 0) == 0) return error.PlatformFailure;
}

/// Updates the title on the UI thread without retaining the input string.
pub fn setTitle(self: *Window, allocator: std.mem.Allocator, title: []const u8) Error!void {
    const hwnd = self.hwnd orelse return error.WindowClosed;
    const wide = std.unicode.utf8ToUtf16LeAllocZ(allocator, title) catch return error.PlatformFailure;
    defer allocator.free(wide);
    if (win.SetWindowTextW(hwnd, wide.ptr) == 0) return error.PlatformFailure;
}

/// Fits a native child to the client area now and on future WM_SIZE messages.
/// Pass null to detach before destroying the child. The window does not own it.
pub fn resizeChild(self: *Window, child: ?win.HWND) void {
    self.child = child;
    if (self.hwnd) |hwnd| self.layoutChild(hwnd);
}

/// Releases the HWND, window class and COM apartment on the creating thread.
pub fn deinit(self: *Window) void {
    if (self.hwnd) |hwnd| _ = win.DestroyWindow(hwnd);
    _ = win.UnregisterClassW(class_name, self.instance);
    _ = win.SetThreadDpiAwarenessContext(self.previous_dpi_context);
    win.CoUninitialize();
    self.* = undefined;
}

fn outerSize(self: *const Window, width: u32, height: u32, dpi: u32) ?win.Point {
    const scale = std.math.cast(i32, dpi) orelse return null;
    if (scale == 0) return null;
    const w = win.MulDiv(std.math.cast(i32, width) orelse return null, scale, 96);
    const h = win.MulDiv(std.math.cast(i32, height) orelse return null, scale, 96);
    if (w < 0 or h < 0) return null;
    var rect: win.Rect = .{ .left = 0, .top = 0, .right = w, .bottom = h };
    if (win.AdjustWindowRectExForDpi(&rect, self.style, 0, 0, dpi) == 0) return null;
    return .{
        .x = std.math.cast(i32, @as(i64, rect.right) - rect.left) orelse return null,
        .y = std.math.cast(i32, @as(i64, rect.bottom) - rect.top) orelse return null,
    };
}

fn layoutChild(self: *Window, hwnd: win.HWND) void {
    const child = self.child orelse return;
    var rect: win.Rect = undefined;
    if (win.GetClientRect(hwnd, &rect) != 0)
        _ = win.SetWindowPos(child, null, 0, 0, rect.right, rect.bottom, position_flags);
}

fn wndProc(hwnd: win.HWND, message: u32, wparam: usize, lparam: isize) callconv(.winapi) isize {
    if (message == win.WM_NCCREATE) {
        const creation: *const win.CreateStruct = @ptrFromInt(@as(usize, @bitCast(lparam)));
        const self: *Window = @ptrCast(@alignCast(creation.param));
        self.hwnd = hwnd;
        _ = win.setUserData(hwnd, win.GWLP_USERDATA, @bitCast(@intFromPtr(self)));
    }
    const data = win.getUserData(hwnd, win.GWLP_USERDATA);
    if (data != 0) {
        const self: *Window = @ptrFromInt(@as(usize, @bitCast(data)));
        switch (message) {
            win.WM_SIZE => {
                self.layoutChild(hwnd);
                return 0;
            },
            win.WM_DPICHANGED => {
                const r: *const win.Rect = @ptrFromInt(@as(usize, @bitCast(lparam)));
                _ = win.SetWindowPos(
                    hwnd,
                    null,
                    r.left,
                    r.top,
                    @max(1, r.right - r.left),
                    @max(1, r.bottom - r.top),
                    position_flags,
                );
                return 0;
            },
            win.WM_GETMINMAXINFO => {
                const info: *win.MinMaxInfo = @ptrFromInt(@as(usize, @bitCast(lparam)));
                const dpi = win.GetDpiForWindow(hwnd);
                if (self.outerSize(self.min_width, self.min_height, dpi)) |size| {
                    info.min_track_size.x = @max(info.min_track_size.x, size.x);
                    info.min_track_size.y = @max(info.min_track_size.y, size.y);
                }
                return 0;
            },
            win.WM_CLOSE => {
                if (self.closing) return 0;
                self.closing = true;
                if (self.pumping) win.PostQuitMessage(0);
                return 0;
            },
            win.WM_DESTROY => {
                if (self.pumping) win.PostQuitMessage(0);
                return 0;
            },
            win.WM_NCDESTROY => {
                _ = win.setUserData(hwnd, win.GWLP_USERDATA, 0);
                self.hwnd = null;
            },
            else => {},
        }
    }
    return win.DefWindowProcW(hwnd, message, wparam, lparam);
}
