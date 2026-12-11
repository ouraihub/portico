const windows = @import("std").os.windows;

pub const HWND = windows.HWND;
pub const HINSTANCE = windows.HINSTANCE;
pub const HANDLE = windows.HANDLE;
pub const Point = extern struct { x: i32, y: i32 };
pub const Rect = extern struct { left: i32, top: i32, right: i32, bottom: i32 };
pub const MinMaxInfo = extern struct {
    reserved: Point,
    max_size: Point,
    max_position: Point,
    min_track_size: Point,
    max_track_size: Point,
};
pub const MonitorInfo = extern struct {
    size: u32 = @sizeOf(MonitorInfo),
    monitor: Rect = undefined,
    work: Rect = undefined,
    flags: u32 = undefined,
};
pub const Placement = extern struct {
    size: u32 = @sizeOf(Placement),
    flags: u32 = 0,
    show: u32 = 0,
    minimized: Point = .{ .x = -1, .y = -1 },
    maximized: Point = .{ .x = -1, .y = -1 },
    normal: Rect = undefined,
};
pub const CreateStruct = extern struct {
    param: *anyopaque,
    instance: ?HINSTANCE,
    menu: ?HANDLE,
    parent: ?HWND,
    cy: i32,
    cx: i32,
    y: i32,
    x: i32,
    style: i32,
    name: [*:0]const u16,
    class: [*:0]const u16,
    ex_style: u32,
};
pub const WindowClass = extern struct {
    style: u32 = 0,
    proc: *const fn (HWND, u32, usize, isize) callconv(.winapi) isize,
    class_extra: i32 = 0,
    window_extra: i32 = 0,
    instance: HINSTANCE,
    icon: ?HANDLE = null,
    cursor: ?HANDLE,
    background: ?HANDLE = @ptrFromInt(6), // COLOR_WINDOW + 1
    menu_name: ?[*:0]const u16 = null,
    class_name: [*:0]const u16,
};
pub const Message = extern struct {
    hwnd: ?HWND,
    message: u32,
    wparam: usize,
    lparam: isize,
    time: u32,
    point: Point,
    private: u32,
};

pub const GWL_STYLE = -16;
pub const GWLP_USERDATA = -21;
pub const WM_DESTROY = 0x0002;
pub const WM_SIZE = 0x0005;
pub const WM_CLOSE = 0x0010;
pub const WM_QUERYENDSESSION = 0x0011;
pub const WM_ENDSESSION = 0x0016;
pub const WM_GETMINMAXINFO = 0x0024;
pub const WM_NCCREATE = 0x0081;
pub const WM_NCDESTROY = 0x0082;
pub const WM_DPICHANGED = 0x02e0;
pub const WS_OVERLAPPEDWINDOW = 0x00cf0000;
pub const WS_THICKFRAME = 0x00040000;
pub const WS_MAXIMIZEBOX = 0x00010000;
pub const SWP_NOMOVE = 0x0002;
pub const SWP_NOZORDER = 0x0004;
pub const SWP_NOACTIVATE = 0x0010;
pub const CW_USEDEFAULT: i32 = -2147483648;
pub const DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2: HANDLE =
    @ptrFromInt(@as(usize, @bitCast(@as(isize, -4))));

pub extern "ole32" fn CoInitializeEx(?*anyopaque, u32) callconv(.winapi) i32;
pub extern "ole32" fn CoUninitialize() callconv(.winapi) void;
pub extern "kernel32" fn GetModuleHandleW(?[*:0]const u16) callconv(.winapi) ?HINSTANCE;
pub extern "kernel32" fn MulDiv(i32, i32, i32) callconv(.winapi) i32;
pub extern "user32" fn SetThreadDpiAwarenessContext(HANDLE) callconv(.winapi) ?HANDLE;
pub extern "user32" fn LoadCursorW(?HINSTANCE, [*:0]const u16) callconv(.winapi) ?HANDLE;
pub extern "user32" fn LoadIconW(?HINSTANCE, [*:0]align(1) const u16) callconv(.winapi) ?HANDLE;
pub extern "user32" fn RegisterClassW(*const WindowClass) callconv(.winapi) u16;
// Class parameters accept MAKEINTATOM as well as UTF-16 names.
pub extern "user32" fn UnregisterClassW([*:0]align(1) const u16, HINSTANCE) callconv(.winapi) i32;
pub extern "user32" fn CreateWindowExW(
    u32,
    [*:0]align(1) const u16,
    [*:0]const u16,
    u32,
    i32,
    i32,
    i32,
    i32,
    ?HWND,
    ?HANDLE,
    HINSTANCE,
    ?*anyopaque,
) callconv(.winapi) ?HWND;
pub extern "user32" fn DestroyWindow(HWND) callconv(.winapi) i32;
pub extern "user32" fn DefWindowProcW(HWND, u32, usize, isize) callconv(.winapi) isize;
pub extern "user32" fn SetWindowLongPtrW(HWND, i32, isize) callconv(.winapi) isize;
pub extern "user32" fn GetWindowLongPtrW(HWND, i32) callconv(.winapi) isize;
extern "user32" fn SetWindowLongW(HWND, i32, i32) callconv(.winapi) i32;
extern "user32" fn GetWindowLongW(HWND, i32) callconv(.winapi) i32;
pub const setUserData = if (@sizeOf(usize) == 8) SetWindowLongPtrW else SetWindowLongW;
pub const getUserData = if (@sizeOf(usize) == 8) GetWindowLongPtrW else GetWindowLongW;
pub extern "user32" fn GetDpiForWindow(HWND) callconv(.winapi) u32;
pub extern "user32" fn AdjustWindowRectExForDpi(
    *Rect,
    u32,
    i32,
    u32,
    u32,
) callconv(.winapi) i32;
pub extern "user32" fn SetWindowPos(HWND, ?HWND, i32, i32, i32, i32, u32) callconv(.winapi) i32;
pub extern "user32" fn GetClientRect(HWND, *Rect) callconv(.winapi) i32;
pub extern "user32" fn MonitorFromWindow(HWND, u32) callconv(.winapi) HANDLE;
pub extern "user32" fn GetMonitorInfoW(HANDLE, *MonitorInfo) callconv(.winapi) i32;
pub extern "user32" fn ShowWindow(HWND, i32) callconv(.winapi) i32;
pub extern "user32" fn IsIconic(HWND) callconv(.winapi) i32;
pub extern "user32" fn GetWindowPlacement(HWND, *Placement) callconv(.winapi) i32;
pub extern "user32" fn SetWindowPlacement(HWND, *const Placement) callconv(.winapi) i32;
pub extern "user32" fn MonitorFromRect(*const Rect, u32) callconv(.winapi) ?HANDLE;
pub extern "user32" fn SetForegroundWindow(HWND) callconv(.winapi) i32;
pub extern "user32" fn GetMessageW(*Message, ?HWND, u32, u32) callconv(.winapi) i32;
pub extern "user32" fn TranslateMessage(*const Message) callconv(.winapi) i32;
pub extern "user32" fn DispatchMessageW(*const Message) callconv(.winapi) isize;
pub extern "user32" fn PostMessageW(HWND, u32, usize, isize) callconv(.winapi) i32;
pub extern "user32" fn PostQuitMessage(i32) callconv(.winapi) void;
pub extern "user32" fn SetWindowTextW(HWND, [*:0]const u16) callconv(.winapi) i32;
