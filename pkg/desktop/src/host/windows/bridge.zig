const protocol = @import("../../bridge.zig");
const Bridge = protocol.Bridge;
const clipboard = @import("clipboard.zig");
const win = @import("win32.zig");
const Operation = @import("../../http_bridge.zig").Operation;
const std = @import("std");
const caps = @import("../../capability.zig");
const services = @import("../../services.zig");
const Window = @import("window.zig");
const Error = @import("../../error.zig").Error;

extern "user32" fn IsZoomed(win.HWND) callconv(.winapi) i32;

export fn portico_window_accepts_bridge(hwnd: win.HWND) bool {
    return @import("window.zig").acceptsBridge(hwnd);
}

// Keep in sync with document_bridge.hpp. Clipboard text belongs to its queued item.
const Dispatch = extern struct {
    id: [protocol.max_encoded_id]u8,
    text: [protocol.max_clipboard_params]u8,
    text_len: u16,
    id_len: u16,
    outcome: u8,
    path: ?[*:0]const u16,
};

export fn portico_bridge_parse(frame: [*]const u8, len: usize, operations: [*]const Operation, count: usize, out: *Dispatch) void {
    var scratch: [protocol.max_encoded_message]u8 = undefined;
    const parsed: Bridge.Parsed = if (len == 0)
        .{ .outcome = .{ .failure = .message_too_large } }
    else
        protocol.parseWebMessage(frame[0..len], &scratch, operations[0..count]);
    out.id_len = 0;
    out.text_len = 0;
    out.path = null;
    if (parsed.id) |id| {
        @memcpy(out.id[0..id.json.len], id.json);
        out.id_len = @intCast(id.json.len);
    }
    out.outcome = switch (parsed.outcome) {
        .failure => |code| @backingInt(code),
        .request => |request| blk: {
            if (request.command == .clipboard_write) {
                var text_buf: [protocol.max_clipboard_params]u8 = undefined;
                const text = Bridge.clipboardText(request.params, &text_buf) orelse unreachable;
                @memcpy(out.text[0..text.len], text);
                out.text_len = @intCast(text.len);
            } else {
                out.path = request.path;
                switch (request.command) {
                    .http_post, .notification_show, .tray_create, .tray_update, .shortcut_register, .shortcut_unregister, .shell_open_external => {
                        @memcpy(out.text[0..request.params.len], request.params);
                        out.text_len = @intCast(request.params.len);
                    },
                    else => {},
                }
            }
            break :blk @as(u8, @backingInt(request.command)) + 128;
        },
    };
}

/// The four return values match loopback_http.hpp. No caller-supplied HTTP data.
export fn portico_bridge_operation(item: *const Dispatch, probe: bool) c_int {
    if (item.outcome < 128) return -1;
    const command: protocol.BridgeCommand = @fromBackingInt(@intCast(item.outcome - 128));
    return switch (command) {
        .fixture_read => 0,
        .fixture_write => 1,
        .fixture_redirect => if (probe) 2 else -1,
        .fixture_slow => if (probe) 3 else -1,
        .http_post => 4,
        else => -1,
    };
}

const NativeResult = extern struct {
    ptr: ?[*]u8,
    len: usize,
};

/// STA only. Close is posted, never dispatched synchronously inside the bridge.
export fn portico_bridge_native(item: *const Dispatch, hwnd: win.HWND, mask: u32, output: *NativeResult) c_int {
    if (item.outcome < 128) return 1;
    const command: protocol.BridgeCommand = @fromBackingInt(@intCast(item.outcome - 128));
    if (command == .runtime_capabilities) return 10;
    const permission = protocol.nativePermission(command) orelse return 1;
    const grants = caps.grantsFromMask(mask);
    if (!grants.allows(permission)) return 4;
    const window = Window.fromHandle(hwnd) orelse return 5;
    const params = item.text[0..item.text_len];
    const service = services.Services.withShell(grants, window.shell);
    switch (command) {
        .window_minimize => return minimize(hwnd),
        .window_toggle_maximize => return toggleMaximize(hwnd),
        .window_close => return closeWindow(hwnd),
        .clipboard_write => clipboard.write(hwnd, params) catch |err| return serviceStatus(err),
        .dialog_open_file, .dialog_save_file, .dialog_select_folder => {
            const kind: services.Dialogs.Kind = switch (command) {
                .dialog_open_file => .open_file,
                .dialog_save_file => .save_file,
                .dialog_select_folder => .select_folder,
                else => unreachable,
            };
            const allocator = std.heap.page_allocator;
            const path = (@import("dialogs.zig").pick(allocator, hwnd, @backingInt(kind)) catch |err| return serviceStatus(err)) orelse return 0;
            defer allocator.free(path);
            const json = std.json.Stringify.valueAlloc(allocator, path, .{}) catch return 5;
            output.* = .{ .ptr = json.ptr, .len = json.len };
        },
        .notification_show => {
            var scratch: [318]u8 = undefined;
            const dto = protocol.decodeParams(protocol.NotificationParams, params, &scratch) orelse return 7;
            service.notifications.show(dto.title, dto.body) catch |err| return serviceStatus(err);
        },
        .tray_create, .tray_update => {
            var scratch: [127]u8 = undefined;
            const dto = protocol.decodeParams(protocol.TrayParams, params, &scratch) orelse return 7;
            (if (command == .tray_create) service.tray.create(dto.label) else service.tray.update(dto.label)) catch |err| return serviceStatus(err);
        },
        .tray_destroy => service.tray.destroy() catch |err| return serviceStatus(err),
        .shortcut_register => {
            const dto = protocol.decodeParams(protocol.ShortcutParams, params, &.{}) orelse return 7;
            service.shortcuts.register(dto.id, dto.modifiers, dto.key) catch |err| return serviceStatus(err);
        },
        .shortcut_unregister => {
            const dto = protocol.decodeParams(protocol.ShortcutIdParams, params, &.{}) orelse return 7;
            service.shortcuts.unregister(dto.id) catch |err| return serviceStatus(err);
        },
        .shell_open_external => {
            var scratch: [2048]u8 = undefined;
            const dto = protocol.decodeParams(protocol.ExternalParams, params, &scratch) orelse return 7;
            services.openExternal(grants, window.external_links, dto.url) catch |err| return serviceStatus(err);
        },
        else => return 1,
    }
    return 0;
}

export fn portico_bridge_free_result(ptr: [*]u8, len: usize) void {
    std.heap.page_allocator.free(ptr[0..len]);
}

fn serviceStatus(err: Error) c_int {
    return switch (err) {
        error.UnsupportedPlatform => 1,
        error.PermissionDenied => 4,
        error.ShortcutConflict => 11,
        else => 5,
    };
}

fn minimize(hwnd: win.HWND) c_int {
    _ = win.ShowWindow(hwnd, 6); // SW_MINIMIZE
    return 0;
}

fn toggleMaximize(hwnd: win.HWND) c_int {
    const style: u32 = @truncate(@as(usize, @bitCast(win.getUserData(hwnd, win.GWL_STYLE))));
    if (style & win.WS_MAXIMIZEBOX == 0) return 4;
    _ = win.ShowWindow(hwnd, if (IsZoomed(hwnd) != 0) 9 else 3); // SW_RESTORE / SW_MAXIMIZE
    return 0;
}

fn closeWindow(hwnd: win.HWND) c_int {
    Window.requestClose(hwnd) catch return 5;
    return 6;
}

export fn portico_bridge_response(item: *const Dispatch, status: c_int, out: [*]u8, capacity: usize) usize {
    const id: ?Bridge.Id = if (item.id_len == 0) null else .{ .json = item.id[0..item.id_len] };
    const failure: ?protocol.ErrorCode = if (item.outcome < 128)
        @fromBackingInt(@intCast(item.outcome))
    else switch (status) {
        0, 6 => null,
        1 => .capability_unavailable,
        2 => .request_failed,
        3 => .bridge_busy,
        4 => .permission_denied,
        7 => .invalid_params,
        8 => .rate_limited,
        9 => .authentication_failed,
        11 => .shortcut_conflict,
        else => .platform_failure,
    };
    const response = Bridge.response(out[0..capacity], id, failure) catch return 0;
    return response.len;
}

export fn portico_bridge_capabilities(item: *const Dispatch, mask: u32, out: [*]u8, capacity: usize) usize {
    var writer: std.Io.Writer = .fixed(out[0..capacity]);
    const matrix = services.capabilitiesFor(caps.grantsFromMask(mask));
    const id = if (item.id_len == 0) "null" else item.id[0..item.id_len];
    writer.print("{{\"id\":{s},\"ok\":true,\"result\":{{", .{id}) catch return 0;
    for (std.enums.values(caps.Capability), 0..) |cap, i| {
        writer.print("{s}\"{s}\":\"{s}\"", .{ if (i == 0) "" else ",", @tagName(cap), @tagName(matrix.get(cap)) }) catch return 0;
    }
    // Relative directory labels only: no account name, app ID or absolute path.
    if (matrix.get(.paths) == .available) writer.writeAll(",\"pathKinds\":[\"app_data\",\"cache\",\"logs\"]") catch return 0;
    writer.writeAll("}}") catch return 0;
    return writer.end;
}

export fn portico_bridge_unknown(item: *const Dispatch) bool {
    return item.outcome == @backingInt(protocol.ErrorCode.unknown_command);
}

export fn portico_bridge_valid_result(ptr: [*]const u8, len: usize) bool {
    return std.json.validate(std.heap.page_allocator, ptr[0..len]) catch false;
}

export fn portico_bridge_document_path(path: [*]const u16, len: usize) bool {
    var ascii: [2048]u8 = undefined;
    if (len > ascii.len) return false;
    for (path[0..len], ascii[0..len]) |c, *byte| {
        if (c > 127) return false;
        byte.* = @intCast(c);
    }
    return @import("../../manifest.zig").validEntry(ascii[0..len]);
}
