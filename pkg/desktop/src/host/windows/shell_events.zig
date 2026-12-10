//! Runtime-owned shell services. Keep State at a stable address and use it on
//! the UI thread, including deinit. The thread pump must dispatch all HWNDs,
//! even when there are no WebViews. Drain take() after each dispatch.
const std = @import("std");
const win = @import("win32.zig");
pub const Error = @import("../../error.zig").Error;

pub const Action = union(enum) { show, exit, notification, shortcut: u32 };

const NotifyIconData = extern struct {
    size: u32 = @sizeOf(NotifyIconData),
    hwnd: win.HWND,
    id: u32,
    flags: u32,
    callback: u32 = 0,
    icon: ?win.HANDLE = null,
    tip: [128]u16 = @splat(0),
    state: u32 = 0,
    state_mask: u32 = 0,
    info: [256]u16 = @splat(0),
    version_or_timeout: u32 = 0,
    info_title: [64]u16 = @splat(0),
    info_flags: u32 = 0,
    guid: extern struct { a: u32, b: u16, c: u16, d: [8]u8 } = .{ .a = 0, .b = 0, .c = 0, .d = @splat(0) },
    balloon_icon: ?win.HANDLE = null,
};

extern "shell32" fn Shell_NotifyIconW(u32, *const NotifyIconData) callconv(.winapi) i32;
extern "kernel32" fn GetLastError() callconv(.winapi) u32;
extern "user32" fn LoadIconW(?win.HINSTANCE, [*:0]const u16) callconv(.winapi) ?win.HANDLE;
extern "user32" fn RegisterWindowMessageW([*:0]const u16) callconv(.winapi) u32;
extern "user32" fn CreatePopupMenu() callconv(.winapi) ?win.HANDLE;
extern "user32" fn DestroyMenu(win.HANDLE) callconv(.winapi) i32;
extern "user32" fn AppendMenuW(win.HANDLE, u32, usize, [*:0]const u16) callconv(.winapi) i32;
extern "user32" fn TrackPopupMenu(win.HANDLE, u32, i32, i32, i32, win.HWND, ?*const win.Rect) callconv(.winapi) u32;
extern "user32" fn SetTimer(win.HWND, usize, u32, ?*const anyopaque) callconv(.winapi) usize;
extern "user32" fn KillTimer(win.HWND, usize) callconv(.winapi) i32;
extern "user32" fn RegisterHotKey(win.HWND, c_int, u32, u32) callconv(.winapi) i32;
extern "user32" fn UnregisterHotKey(win.HWND, c_int) callconv(.winapi) i32;

const wide = std.unicode.utf8ToUtf16LeStringLiteral;
const nim_add = 0;
const nim_modify = 1;
const nim_delete = 2;
const nim_setversion = 4;
const nif_message = 1;
const nif_icon = 2;
const nif_tip = 4;
const nif_info = 0x10;
const nif_showtip = 0x80;
const tray_id = 1;
const tray_callback = 0x8000;
const balloon_callback = 0x8001;
const tray_menu = 0x8002;
const Shortcut = struct { id: u32, native_id: c_int };
const allocator = std.heap.page_allocator;
const instance_timer = 1; // Notification timers start at 2.

pub const State = struct {
    hwnd: ?win.HWND = null,
    instance: win.HINSTANCE = undefined,
    class: u16 = 0,
    taskbar_created: u32 = 0,
    icon: win.HANDLE = undefined, // Shared IDI_APPLICATION; not ours to destroy.
    tray: ?[128]u16 = null,
    menu_open: bool = false,
    notification_id: ?u32 = null,
    next_notification_id: u32 = 2,
    shortcuts: std.ArrayList(Shortcut) = .empty,
    next_shortcut_id: c_int = 0,
    actions: std.ArrayList(Action) = .empty,
    action_head: usize = 0,
    session_ending: bool = false,
    session_checkpoint: ?struct { context: *anyopaque, save: *const fn (*anyopaque) void } = null,

    pub fn init(self: *State) Error!void {
        self.* = .{};
        const instance = win.GetModuleHandleW(null) orelse return error.PlatformFailure;
        const icon = LoadIconW(null, @ptrFromInt(32512)) orelse return error.PlatformFailure;
        const taskbar_created = RegisterWindowMessageW(wide("TaskbarCreated"));
        if (taskbar_created == 0) return error.PlatformFailure;
        var name_buf: [64]u8 = undefined;
        const name = std.fmt.bufPrint(&name_buf, "Portico.ShellEvents.{x}", .{@intFromPtr(self)}) catch unreachable;
        var class_name: [64]u16 = undefined;
        try boundedText(&class_name, name);
        const class = win.RegisterClassW(&.{
            .proc = wndProc,
            .instance = instance,
            .cursor = null,
            .background = null,
            .class_name = @ptrCast(&class_name),
        });
        if (class == 0) return error.PlatformFailure;
        const atom: [*:0]align(1) const u16 = @ptrFromInt(class);
        errdefer _ = win.UnregisterClassW(atom, instance);
        // Unowned hidden top-level HWND: Explorer broadcasts TaskbarCreated to
        // top-level windows, not HWND_MESSAGE windows.
        const hwnd = win.CreateWindowExW(0, atom, wide(""), 0, 0, 0, 0, 0, null, null, instance, self) orelse
            return error.PlatformFailure;
        self.hwnd = hwnd;
        self.instance = instance;
        self.class = class;
        self.taskbar_created = taskbar_created;
        self.icon = icon;
    }

    pub fn startInstancePolling(self: *State) Error!void {
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        if (SetTimer(hwnd, instance_timer, 50, null) == 0) return error.PlatformFailure;
    }

    pub fn deinit(self: *State) void {
        const hwnd = self.hwnd orelse return;
        _ = KillTimer(hwnd, instance_timer);
        self.endNotification();
        self.trayDestroy() catch {};
        for (self.shortcuts.items) |shortcut| _ = UnregisterHotKey(hwnd, shortcut.native_id);
        _ = win.DestroyWindow(hwnd);
        _ = win.UnregisterClassW(@ptrFromInt(self.class), self.instance);
        self.shortcuts.deinit(allocator);
        self.actions.deinit(allocator);
        self.* = .{};
    }

    pub fn trayCreate(self: *State, label: []const u8) Error!void {
        if (self.trayActive()) return self.trayUpdate(label);
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        var tip: [128]u16 = undefined;
        try boundedText(&tip, label);
        try self.addTray(hwnd, tip);
        self.tray = tip;
    }

    fn addTray(self: *State, hwnd: win.HWND, tip: [128]u16) Error!void {
        var data: NotifyIconData = .{
            .hwnd = hwnd,
            .id = tray_id,
            .flags = nif_message | nif_icon | nif_tip | nif_showtip,
            .callback = tray_callback,
            .icon = self.icon,
            .tip = tip,
        };
        try shell(nim_add, &data);
        errdefer deleteIcon(hwnd, tray_id) catch {};
        data.version_or_timeout = 4; // NOTIFYICON_VERSION_4
        try shell(nim_setversion, &data);
    }

    pub fn trayUpdate(self: *State, label: []const u8) Error!void {
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        if (!self.trayActive()) return error.PlatformFailure;
        var data: NotifyIconData = .{ .hwnd = hwnd, .id = tray_id, .flags = nif_tip | nif_showtip };
        try boundedText(&data.tip, label);
        try shell(nim_modify, &data);
        self.tray = data.tip;
    }

    pub fn trayDestroy(self: *State) Error!void {
        if (!self.trayActive()) return;
        try deleteIcon(self.hwnd.?, tray_id);
        self.tray = null;
    }

    pub fn trayActive(self: *const State) bool {
        return self.tray != null;
    }

    pub fn notify(self: *State, title: []const u8, body: []const u8) Error!void {
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        const id = self.next_notification_id;
        var data: NotifyIconData = .{
            .hwnd = hwnd,
            .id = id,
            .flags = nif_message | nif_icon | nif_tip,
            .callback = balloon_callback,
            .icon = self.icon,
        };
        try boundedText(&data.info_title, title);
        try boundedText(&data.info, body);
        if (data.info[0] == 0) return error.PlatformFailure; // Empty NIF_INFO dismisses a balloon.
        @memcpy(data.tip[0..data.info_title.len], &data.info_title);
        // Version 4 callbacks carry the icon ID in the high word of lParam.
        // Rotate IDs so a queued callback for a replaced balloon is stale.
        self.next_notification_id = if (id == std.math.maxInt(u16)) 2 else id + 1;
        self.endNotification();
        try shell(nim_add, &data);
        errdefer deleteIcon(hwnd, id) catch {};
        data.version_or_timeout = 4; // NOTIFYICON_VERSION_4
        try shell(nim_setversion, &data);
        // Some shells suppress balloons without reporting a dismissal. Bound
        // the transient icon's lifetime even in that case.
        if (SetTimer(hwnd, id, 60_000, null) == 0) return error.PlatformFailure;
        errdefer _ = KillTimer(hwnd, id);
        data.flags = nif_info;
        data.info_flags = 1; // NIIF_INFO
        try shell(nim_modify, &data);
        self.notification_id = id;
    }

    fn endNotification(self: *State) void {
        const id = self.notification_id orelse return;
        const hwnd = self.hwnd.?;
        self.notification_id = null;
        _ = KillTimer(hwnd, id);
        deleteIcon(hwnd, id) catch {};
    }

    pub fn register(self: *State, id: u32, modifiers: u32, key: u32) (Error || error{ShortcutConflict})!void {
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        if (modifiers & ~@as(u32, 0x400f) != 0 or key == 0 or key > 0xff) return error.PlatformFailure;
        if (self.shortcutIndex(id) != null) return error.ShortcutConflict;
        // Application IDs are u32; Win32 reserves 0xc000 and above. Rotate
        // native IDs so queued messages for an unregistered key are ignored.
        const limit = 0xc000;
        if (self.shortcuts.items.len == limit) return error.PlatformFailure;
        var native_id = self.next_shortcut_id;
        while (self.nativeShortcut(native_id) != null) native_id = @mod(native_id + 1, limit);
        self.shortcuts.ensureUnusedCapacity(allocator, 1) catch return error.PlatformFailure;
        if (RegisterHotKey(hwnd, native_id, modifiers, key) == 0) {
            if (GetLastError() == 1409) return error.ShortcutConflict; // ERROR_HOTKEY_ALREADY_REGISTERED
            return error.PlatformFailure;
        }
        self.shortcuts.appendAssumeCapacity(.{ .id = id, .native_id = native_id });
        self.next_shortcut_id = @mod(native_id + 1, limit);
    }

    pub fn unregister(self: *State, id: u32) Error!void {
        const hwnd = self.hwnd orelse return error.PlatformFailure;
        const index = self.shortcutIndex(id) orelse return error.PlatformFailure;
        if (UnregisterHotKey(hwnd, self.shortcuts.items[index].native_id) == 0) return error.PlatformFailure;
        _ = self.shortcuts.swapRemove(index);
    }

    fn shortcutIndex(self: *const State, id: u32) ?usize {
        for (self.shortcuts.items, 0..) |entry, i| if (entry.id == id) return i;
        return null;
    }

    fn nativeShortcut(self: *const State, native_id: c_int) ?u32 {
        for (self.shortcuts.items) |entry| if (entry.native_id == native_id) return entry.id;
        return null;
    }

    fn emit(self: *State, action: Action) void {
        self.actions.append(allocator, action) catch {}; // No error channel in WndProc.
    }

    pub fn take(self: *State) ?Action {
        if (self.action_head == self.actions.items.len) return null;
        const action = self.actions.items[self.action_head];
        self.action_head += 1;
        if (self.action_head == self.actions.items.len) {
            self.actions.clearRetainingCapacity();
            self.action_head = 0;
        }
        return action;
    }

    fn trayMenu(self: *State, hwnd: win.HWND, x: i32, y: i32) void {
        if (self.menu_open) return;
        self.menu_open = true;
        defer self.menu_open = false;
        const menu = CreatePopupMenu() orelse return;
        defer _ = DestroyMenu(menu);
        if (AppendMenuW(menu, 0, 1, wide("&Show")) == 0 or
            AppendMenuW(menu, 0, 2, wide("E&xit")) == 0) return;
        _ = win.SetForegroundWindow(hwnd);
        // TPM_RETURNCMD | TPM_NONOTIFY | TPM_RIGHTBUTTON. Only a command
        // returned by this popup can emit Show or Exit.
        const selected = TrackPopupMenu(menu, 0x0182, x, y, 0, hwnd, null);
        _ = win.PostMessageW(hwnd, 0, 0, 0); // WM_NULL lets the next popup dismiss normally.
        switch (selected) {
            1 => self.emit(.show),
            2 => self.emit(.exit),
            else => {},
        }
    }
};

fn shell(command: u32, data: *const NotifyIconData) Error!void {
    if (Shell_NotifyIconW(command, data) == 0) return error.PlatformFailure;
}

fn deleteIcon(hwnd: win.HWND, id: u32) Error!void {
    try shell(nim_delete, &.{ .hwnd = hwnd, .id = id, .flags = 0 });
}

fn wndProc(hwnd: win.HWND, msg: u32, wp: usize, lp: isize) callconv(.winapi) isize {
    if (msg == win.WM_NCCREATE) {
        const create: *const win.CreateStruct = @ptrFromInt(@as(usize, @bitCast(lp)));
        _ = win.setUserData(hwnd, win.GWLP_USERDATA, @bitCast(@intFromPtr(create.param)));
    }
    const ptr = win.getUserData(hwnd, win.GWLP_USERDATA);
    if (ptr == 0) return win.DefWindowProcW(hwnd, msg, wp, lp);
    const self: *State = @ptrFromInt(@as(usize, @bitCast(ptr)));
    if (msg == self.taskbar_created) {
        self.endNotification();
        if (self.tray) |tip| self.addTray(hwnd, tip) catch {
            self.tray = null;
        };
        return 0;
    }
    switch (msg) {
        win.WM_NCDESTROY => _ = win.setUserData(hwnd, win.GWLP_USERDATA, 0),
        win.WM_CLOSE => return 0, // Only Runtime owns this HWND's lifetime.
        win.WM_QUERYENDSESSION => return 1,
        win.WM_ENDSESSION => {
            if (wp != 0 and !self.session_ending) {
                self.session_ending = true;
                if (self.session_checkpoint) |checkpoint| checkpoint.save(checkpoint.context);
            }
            return 0;
        },
        tray_callback => {
            const event: u32 = @truncate(@as(usize, @bitCast(lp)));
            if (event == ((tray_id << 16) | 0x007b) and self.trayActive()) { // WM_CONTEXTMENU
                // Run the modal menu after returning control to Explorer.
                _ = win.PostMessageW(hwnd, tray_menu, wp, 0);
            }
            return 0;
        },
        tray_menu => {
            if (self.trayActive()) {
                const x: i16 = @bitCast(@as(u16, @truncate(wp)));
                const y: i16 = @bitCast(@as(u16, @truncate(wp >> 16)));
                self.trayMenu(hwnd, x, y);
            }
            return 0;
        },
        balloon_callback => {
            const packed_event: u32 = @truncate(@as(usize, @bitCast(lp)));
            const event: u16 = @truncate(packed_event);
            if (packed_event >> 16 == (self.notification_id orelse return 0)) switch (event) {
                0x0405 => { // NIN_BALLOONUSERCLICK
                    self.endNotification();
                    self.emit(.notification);
                },
                0x0403, 0x0404 => self.endNotification(), // NIN_BALLOONHIDE / TIMEOUT
                else => {},
            };
            return 0;
        },
        0x0113 => { // WM_TIMER
            if (wp == (self.notification_id orelse return 0)) self.endNotification();
            return 0;
        },
        0x0312 => { // WM_HOTKEY
            if (std.math.cast(c_int, wp)) |native_id| {
                if (self.nativeShortcut(native_id)) |id| self.emit(.{ .shortcut = id });
            }
            return 0;
        },
        else => {},
    }
    return win.DefWindowProcW(hwnd, msg, wp, lp);
}

// Shell fields count UTF-16 code units, including the terminator. Truncate
// only at scalar boundaries and never pass a partial surrogate to Explorer.
pub fn boundedText(out: []u16, input: []const u8) Error!void {
    @memset(out, 0);
    var src: usize = 0;
    var dst: usize = 0;
    while (src < input.len and dst < out.len - 1) {
        const len = std.unicode.utf8ByteSequenceLength(input[src]) catch return error.PlatformFailure;
        if (len > input.len - src) return error.PlatformFailure;
        const scalar = std.unicode.utf8Decode(input[src..][0..len]) catch return error.PlatformFailure;
        if (scalar == 0) return error.PlatformFailure;
        if (scalar <= 0xffff) {
            out[dst] = @intCast(scalar);
            dst += 1;
        } else {
            if (dst + 2 >= out.len) break;
            const pair = scalar - 0x10000;
            out[dst] = @intCast(0xd800 + (pair >> 10));
            out[dst + 1] = @intCast(0xdc00 + (pair & 0x3ff));
            dst += 2;
        }
        src += len;
    }
}
