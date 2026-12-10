const std = @import("std");
const win = @import("win32.zig");
const Error = @import("../../error.zig").Error;
const request_protocol = @import("../../instance_request.zig");
const Allocator = std.mem.Allocator;
const Self = @This();

pub const Request = request_protocol.Request;

const SecurityAttributes = extern struct {
    length: u32 = @sizeOf(SecurityAttributes),
    descriptor: *anyopaque,
    inherit: i32 = 0,
};

extern "advapi32" fn OpenProcessToken(win.HANDLE, u32, *win.HANDLE) callconv(.winapi) i32;
extern "advapi32" fn GetTokenInformation(win.HANDLE, u32, *anyopaque, u32, *u32) callconv(.winapi) i32;
extern "advapi32" fn ConvertSidToStringSidW(*const anyopaque, *[*:0]u16) callconv(.winapi) i32;
extern "advapi32" fn ConvertStringSecurityDescriptorToSecurityDescriptorW([*:0]const u16, u32, **anyopaque, ?*u32) callconv(.winapi) i32;
extern "kernel32" fn GetLastError() callconv(.winapi) u32;
extern "kernel32" fn SetLastError(u32) callconv(.winapi) void;
extern "kernel32" fn CreateMutexW(*const SecurityAttributes, i32, [*:0]const u16) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn ReleaseMutex(win.HANDLE) callconv(.winapi) i32;
extern "kernel32" fn LocalFree(*anyopaque) callconv(.winapi) ?*anyopaque;
extern "kernel32" fn CloseHandle(win.HANDLE) callconv(.winapi) i32;
extern "kernel32" fn CreateNamedPipeW([*:0]const u16, u32, u32, u32, u32, u32, u32, ?*const SecurityAttributes) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn ConnectNamedPipe(win.HANDLE, ?*anyopaque) callconv(.winapi) i32;
extern "kernel32" fn DisconnectNamedPipe(win.HANDLE) callconv(.winapi) i32;
extern "kernel32" fn PeekNamedPipe(win.HANDLE, ?*anyopaque, u32, ?*u32, *u32, ?*u32) callconv(.winapi) i32;
extern "kernel32" fn ReadFile(win.HANDLE, *anyopaque, u32, *u32, ?*anyopaque) callconv(.winapi) i32;
extern "kernel32" fn WriteFile(win.HANDLE, *const anyopaque, u32, *u32, ?*anyopaque) callconv(.winapi) i32;
extern "kernel32" fn CreateFileW([*:0]const u16, u32, u32, ?*anyopaque, u32, u32, ?win.HANDLE) callconv(.winapi) ?win.HANDLE;
extern "kernel32" fn WaitNamedPipeW([*:0]const u16, u32) callconv(.winapi) i32;
extern "kernel32" fn GetTickCount64() callconv(.winapi) u64;
extern "user32" fn FindWindowW([*:0]const u16, ?[*:0]const u16) callconv(.winapi) ?win.HWND;
extern "user32" fn IsWindowVisible(win.HWND) callconv(.winapi) i32;
extern "user32" fn ShowWindowAsync(win.HWND, i32) callconv(.winapi) i32;

const ERROR_BROKEN_PIPE = 109;
const ERROR_NO_DATA = 232;
const ERROR_PIPE_CONNECTED = 535;
const ERROR_PIPE_LISTENING = 536;
const PIPE_ACCESS_INBOUND = 0x00000001;
const FILE_FLAG_FIRST_PIPE_INSTANCE = 0x00080000;
const PIPE_TYPE_BYTE = 0x00000000;
const PIPE_READMODE_BYTE = 0x00000000;
const PIPE_NOWAIT = 0x00000001;
const PIPE_REJECT_REMOTE_CLIENTS = 0x00000008;
const GENERIC_WRITE = 0x40000000;
const OPEN_EXISTING = 3;

allocator: Allocator,
class: [:0]u16,
pipe_name: [:0]u16,
mutex: ?win.HANDLE,
listener: ?win.HANDLE = null,
idle_since: ?u64 = null,

fn currentSid() Error![*:0]u16 {
    var token: win.HANDLE = undefined;
    if (OpenProcessToken(std.os.windows.current_process, 8, &token) == 0) return error.PlatformFailure;
    defer _ = CloseHandle(token);
    // TOKEN_USER followed by its SID (SECURITY_MAX_SID_SIZE == 68).
    var data: [128]u8 align(@alignOf(usize)) = undefined;
    var used: u32 = undefined;
    if (GetTokenInformation(token, 1, &data, data.len, &used) == 0) return error.PlatformFailure;
    const sid = @as(*const *const anyopaque, @ptrCast(&data)).*;
    var text: [*:0]u16 = undefined;
    if (ConvertSidToStringSidW(sid, &text) == 0) return error.PlatformFailure;
    return text;
}

fn name(allocator: Allocator, prefix: []const u8, sid: [*:0]u16, app_id: []const u8) Error![:0]u16 {
    var bytes: [256]u8 = undefined;
    var digest: [32]u8 = undefined;
    std.crypto.hash.sha2.Sha256.hash(std.mem.sliceAsBytes(std.mem.span(sid)), &digest, .{});
    const user = std.fmt.bytesToHex(digest, .lower);
    var lower: [128]u8 = undefined;
    const value = std.fmt.bufPrint(&bytes, "{s}{s}.{s}", .{ prefix, &user, std.ascii.lowerString(&lower, app_id) }) catch
        return error.PlatformFailure;
    return std.unicode.utf8ToUtf16LeAllocZ(allocator, value) catch error.PlatformFailure;
}

fn securityDescriptor(sid: [*:0]u16, storage: *[192]u16) Error!*anyopaque {
    const prefix = std.unicode.utf8ToUtf16LeStringLiteral("D:P(A;;GA;;;");
    const suffix = std.unicode.utf8ToUtf16LeStringLiteral(")");
    const wide_sid = std.mem.span(sid);
    if (prefix.len + wide_sid.len + suffix.len + 1 > storage.len) return error.PlatformFailure;
    @memcpy(storage[0..prefix.len], prefix);
    @memcpy(storage[prefix.len..][0..wide_sid.len], wide_sid);
    const end = prefix.len + wide_sid.len;
    storage[end] = suffix[0];
    storage[end + 1] = 0;
    var descriptor: *anyopaque = undefined;
    if (ConvertStringSecurityDescriptorToSecurityDescriptorW(storage[0 .. end + 1 :0].ptr, 1, &descriptor, null) == 0)
        return error.PlatformFailure;
    return descriptor;
}

fn createListener(self: *Self) Error!win.HANDLE {
    const sid = try currentSid();
    defer _ = LocalFree(sid);
    var sddl: [192]u16 = undefined;
    const descriptor = try securityDescriptor(sid, &sddl);
    defer _ = LocalFree(descriptor);
    const mode = PIPE_TYPE_BYTE | PIPE_READMODE_BYTE | PIPE_NOWAIT | PIPE_REJECT_REMOTE_CLIENTS;
    const pipe = CreateNamedPipeW(self.pipe_name.ptr, PIPE_ACCESS_INBOUND | FILE_FLAG_FIRST_PIPE_INSTANCE, mode, 1, 2048, 2048, 0, &.{ .descriptor = descriptor }) orelse return error.PlatformFailure;
    if (@intFromPtr(pipe) == std.math.maxInt(usize)) {
        _ = CloseHandle(pipe);
        return error.PlatformFailure;
    }
    return pipe;
}

fn arm(self: *Self) void {
    const pipe = self.listener orelse return;
    _ = ConnectNamedPipe(pipe, null);
}

pub fn windowClass(allocator: Allocator, app_id: []const u8) Error![:0]u16 {
    if (!@import("../../manifest.zig").validAppId(app_id)) return error.PlatformFailure;
    const sid = try currentSid();
    defer _ = LocalFree(sid);
    return name(allocator, "Portico.Window.", sid, app_id);
}

/// Call before app initialization, and release after it on this same thread.
pub fn acquire(allocator: Allocator, app_id: []const u8) Error!Self {
    if (!@import("../../manifest.zig").validAppId(app_id)) return error.PlatformFailure;
    const sid = try currentSid();
    defer _ = LocalFree(sid);
    const class = try name(allocator, "Portico.Window.", sid, app_id);
    errdefer allocator.free(class);
    const pipe_name = try name(allocator, "\\\\.\\pipe\\Portico.", sid, app_id);
    errdefer allocator.free(pipe_name);
    const mutex_name = try name(allocator, "Global\\Portico.", sid, app_id);
    defer allocator.free(mutex_name);
    var sddl: [192]u16 = undefined;
    const descriptor = try securityDescriptor(sid, &sddl);
    defer _ = LocalFree(descriptor);
    SetLastError(0);
    const mutex = CreateMutexW(&.{ .descriptor = descriptor }, 1, mutex_name.ptr) orelse return error.PlatformFailure;
    if (GetLastError() == 183) {
        _ = CloseHandle(mutex);
        return .{ .allocator = allocator, .class = class, .pipe_name = pipe_name, .mutex = null };
    }
    return .{ .allocator = allocator, .class = class, .pipe_name = pipe_name, .mutex = mutex };
}

pub fn isOwner(self: *const Self) bool {
    return self.mutex != null;
}

/// The lock is global, but Windows can activate only on the current desktop.
pub fn activateExisting(self: *const Self) bool {
    if (self.isOwner()) return false;
    const hwnd = FindWindowW(self.class.ptr, null) orelse return false;
    if (IsWindowVisible(hwnd) == 0) return false;
    if (win.IsIconic(hwnd) != 0) _ = ShowWindowAsync(hwnd, 9); // SW_RESTORE
    _ = win.SetForegroundWindow(hwnd);
    return true;
}

pub fn listen(self: *Self) Error!void {
    if (!self.isOwner()) return error.PlatformFailure;
    if (self.listener != null) return;
    self.listener = try createListener(self);
    arm(self);
}

pub fn send(self: *const Self, request: Request) Error!void {
    if (self.isOwner()) return error.PlatformFailure;
    var frame: [request_protocol.max_frame]u8 = undefined;
    const bytes = request_protocol.encode(&frame, request) orelse return error.PlatformFailure;
    if (WaitNamedPipeW(self.pipe_name.ptr, 250) == 0) return error.PlatformFailure;
    const pipe = CreateFileW(self.pipe_name.ptr, GENERIC_WRITE, 0, null, OPEN_EXISTING, 0, null) orelse return error.PlatformFailure;
    if (@intFromPtr(pipe) == std.math.maxInt(usize)) {
        _ = CloseHandle(pipe);
        return error.PlatformFailure;
    }
    defer _ = CloseHandle(pipe);
    var written: u32 = 0;
    if (WriteFile(pipe, bytes.ptr, @intCast(bytes.len), &written, null) == 0 or written != bytes.len) return error.PlatformFailure;
}

pub fn take(self: *Self, buffer: *[request_protocol.max_frame]u8) ?Request {
    const pipe = self.listener orelse return null;
    var available: u32 = 0;
    if (PeekNamedPipe(pipe, buffer, @intCast(buffer.len), &available, &available, null) == 0) {
        const err = GetLastError();
        if (err == ERROR_PIPE_LISTENING) {
            if (ConnectNamedPipe(pipe, null) == 0 and GetLastError() != ERROR_PIPE_CONNECTED) return null;
            if (PeekNamedPipe(pipe, buffer, @intCast(buffer.len), &available, &available, null) == 0) return null;
        } else {
            if (err == ERROR_BROKEN_PIPE or err == ERROR_NO_DATA) {
                _ = DisconnectNamedPipe(pipe);
                arm(self);
            }
            self.idle_since = null;
            return null;
        }
    }
    const now = GetTickCount64();
    if (available < 4) {
        if (self.idle_since == null) self.idle_since = now;
        if (now - self.idle_since.? >= 250) {
            _ = DisconnectNamedPipe(pipe);
            arm(self);
            self.idle_since = null;
        }
        return null;
    }
    const payload_len = std.mem.readInt(u16, buffer[2..4], .little);
    const total = 4 + @as(usize, payload_len);
    if (total > buffer.len or available < total) {
        if (self.idle_since == null) self.idle_since = now;
        if (now - self.idle_since.? >= 250) {
            _ = DisconnectNamedPipe(pipe);
            arm(self);
            self.idle_since = null;
        }
        return null;
    }
    if (available != total) {
        _ = DisconnectNamedPipe(pipe);
        arm(self);
        self.idle_since = null;
        return null;
    }
    var read: u32 = 0;
    if (ReadFile(pipe, buffer, @intCast(total), &read, null) == 0 or read != total) {
        _ = DisconnectNamedPipe(pipe);
        arm(self);
        self.idle_since = null;
        return null;
    }
    const request = request_protocol.decode(buffer[0..total]);
    _ = DisconnectNamedPipe(pipe);
    arm(self);
    self.idle_since = null;
    return request;
}

pub fn deinit(self: *Self) void {
    if (self.listener) |listener| _ = CloseHandle(listener);
    if (self.mutex) |mutex| {
        _ = ReleaseMutex(mutex);
        _ = CloseHandle(mutex);
    }
    self.allocator.free(self.pipe_name);
    self.allocator.free(self.class);
    self.* = undefined;
}
