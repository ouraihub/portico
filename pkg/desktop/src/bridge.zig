//! Bounded desktop JSON protocol. Parsing borrows from the request buffer.
const std = @import("std");
const Scanner = std.json.Scanner;

pub const max_message = 16 * 1024;
pub const max_id = 128;
pub const max_clipboard_params = 4096;
// One decoded byte can be written as six JSON bytes (e.g. "\u0000").
pub const max_encoded_id = 6 * max_id + 2;
pub const max_response = max_encoded_id + 64;

pub const BridgeCommand = enum {
    window_minimize,
    window_toggle_maximize,
    window_close,
    clipboard_write,
    fixture_read,
    fixture_write,
    fixture_redirect,
    fixture_slow,
    http_post,
    runtime_capabilities,
    dialog_open_file,
    dialog_save_file,
    dialog_select_folder,
    notification_show,
    tray_create,
    tray_update,
    tray_destroy,
    shortcut_register,
    shortcut_unregister,
    shell_open_external,
};

pub const ErrorCode = enum {
    message_too_large,
    invalid_json,
    missing_id,
    invalid_id,
    id_too_large,
    missing_method,
    invalid_method,
    missing_params,
    invalid_params,
    params_too_large,
    unknown_command,
    capability_unavailable,
    request_failed,
    bridge_busy,
    permission_denied,
    platform_failure,
    rate_limited,
    authentication_failed,
    shortcut_conflict,
};

pub const max_encoded_message = 6 * max_message + 64;
const capability = @import("capability.zig");
pub const CommandSpec = struct {
    command: BridgeCommand,
    permission: ?capability.Permission = null,
    decode: *const fn ([]const u8) bool = emptyParams,
    limit: usize = 64,
};

pub fn register(comptime entries: []const struct { []const u8, CommandSpec }) std.StaticStringMap(CommandSpec) {
    comptime {
        for (entries, 0..) |entry, i| {
            if (entry[0].len == 0 or entry[0].len > 64 or entry[1].limit == 0 or entry[1].limit > max_message)
                @compileError("desktop bridge: invalid command bounds");
            for (entries[0..i]) |prior| {
                if (std.mem.eql(u8, prior[0], entry[0]) or prior[1].command == entry[1].command)
                    @compileError("desktop bridge: duplicate command");
            }
        }
    }
    return .initComptime(entries);
}

const specs: []const struct { []const u8, CommandSpec } = &.{
    .{ "window.minimize", .{ .command = .window_minimize, .permission = .window } },
    .{ "window.toggleMaximize", .{ .command = .window_toggle_maximize, .permission = .window } },
    .{ "window.close", .{ .command = .window_close, .permission = .window } },
    .{ "clipboard.write", .{ .command = .clipboard_write, .permission = .clipboard, .decode = clipboardParams, .limit = max_clipboard_params } },
    .{ "fixture.read", .{ .command = .fixture_read } },
    .{ "fixture.write", .{ .command = .fixture_write } },
    .{ "fixture.redirect", .{ .command = .fixture_redirect } },
    .{ "fixture.slow", .{ .command = .fixture_slow } },
    .{ "runtime.capabilities", .{ .command = .runtime_capabilities } },
    .{ "dialog.openFile", .{ .command = .dialog_open_file, .permission = .file_dialog } },
    .{ "dialog.saveFile", .{ .command = .dialog_save_file, .permission = .file_dialog } },
    .{ "dialog.selectFolder", .{ .command = .dialog_select_folder, .permission = .file_dialog } },
    .{ "notification.show", .{ .command = .notification_show, .permission = .notifications, .decode = notificationParams, .limit = 2048 } },
    .{ "tray.create", .{ .command = .tray_create, .permission = .tray, .decode = trayParams, .limit = 800 } },
    .{ "tray.update", .{ .command = .tray_update, .permission = .tray, .decode = trayParams, .limit = 800 } },
    .{ "tray.destroy", .{ .command = .tray_destroy, .permission = .tray } },
    .{ "shortcut.register", .{ .command = .shortcut_register, .permission = .shortcuts, .decode = shortcutParams, .limit = 128 } },
    .{ "shortcut.unregister", .{ .command = .shortcut_unregister, .permission = .shortcuts, .decode = shortcutIdParams } },
    .{ "shell.openExternal", .{ .command = .shell_open_external, .permission = .external_links, .decode = externalParams, .limit = max_clipboard_params } },
};
const commands = register(specs);

pub fn nativePermission(command_id: BridgeCommand) ?capability.Permission {
    inline for (specs) |entry| {
        if (entry[1].command == command_id) return entry[1].permission;
    }
    return null;
}

pub fn command(method: []const u8) ?BridgeCommand {
    return if (commands.get(method)) |entry| entry.command else null;
}

pub const Bridge = struct {
    pub const Id = struct {
        /// The validated JSON string token, including quotes. Keep it encoded
        /// so responses preserve each ID's value without decoding it twice.
        json: []const u8,
    };

    pub const Request = struct { command: BridgeCommand, params: []const u8, path: ?[*:0]const u16 = null };
    pub const Parsed = struct {
        id: ?Id = null,
        outcome: union(enum) { request: Request, failure: ErrorCode },

        fn fail(id: ?Id, code: ErrorCode) Parsed {
            return .{ .id = id, .outcome = .{ .failure = code } };
        }
    };

    /// Hold `message` alive while using the returned ID or request params.
    pub fn parse(message: []const u8) Parsed {
        return parseWith(message, &.{});
    }

    pub fn parseWith(message: []const u8, operations: []const @import("http_bridge.zig").Operation) Parsed {
        if (message.len > max_message) return .fail(null, .message_too_large);
        const Field = enum { id, method, params };
        const fields = scanObject(Field, message, false) orelse return .fail(null, .invalid_json);
        const id_token = fields.get(.id) orelse return .fail(null, .missing_id);
        var id_buf: [max_id]u8 = undefined;
        const id_value = decodeString(id_token, &id_buf) catch |err| return .fail(null, switch (err) {
            error.WriteFailed => .id_too_large,
            else => .invalid_id,
        });
        if (id_value.len == 0) return .fail(null, .invalid_id);
        const id: Id = .{ .json = id_token };

        const method_token = fields.get(.method) orelse return .fail(id, .missing_method);
        var method_buf: [64]u8 = undefined;
        const method = decodeString(method_token, &method_buf) catch |err| return .fail(id, switch (err) {
            error.WriteFailed => .unknown_command,
            else => .invalid_method,
        });
        if (method.len == 0) return .fail(id, .invalid_method);
        const entry = commands.get(method);
        var path: ?[*:0]const u16 = null;
        if (entry == null) {
            for (operations) |operation| {
                if (!std.mem.eql(u8, method, std.mem.span(operation.method))) continue;
                path = operation.path;
                break;
            }
            if (path == null) return .fail(id, .unknown_command);
        }
        const params = fields.get(.params) orelse return .fail(id, .missing_params);
        if (params.len > if (entry) |spec| spec.limit else max_clipboard_params) return .fail(id, .params_too_large);
        if (entry == null) {
            if (params[0] != '{') return .fail(id, .invalid_params);
            return .{ .id = id, .outcome = .{ .request = .{ .command = .http_post, .params = params, .path = path } } };
        }
        if (!entry.?.decode(params)) return .fail(id, .invalid_params);
        return .{ .id = id, .outcome = .{ .request = .{ .command = entry.?.command, .params = params } } };
    }

    /// `failure == null` means the request was successfully dispatched.
    /// A valid ID is the only request data ever returned to the page.
    pub fn response(out: []u8, id: ?Id, failure: ?ErrorCode) error{NoSpaceLeft}![]const u8 {
        const token = if (id) |value| value.json else "null";
        if (failure) |code| return std.fmt.bufPrint(out, "{{\"id\":{s},\"ok\":false,\"error\":{{\"code\":\"{s}\"}}}}", .{ token, @tagName(code) });
        return std.fmt.bufPrint(out, "{{\"id\":{s},\"ok\":true,\"result\":null}}", .{token});
    }

    pub fn clipboardText(params: []const u8, scratch: []u8) ?[]const u8 {
        const fields = scanObject(enum { text }, params, true) orelse return null;
        const text = decodeString(fields.get(.text) orelse return null, scratch) catch return null;
        if (std.mem.findScalar(u8, text, 0) != null) return null;
        return text;
    }
};

fn emptyParams(params: []const u8) bool {
    return params.len >= 2 and params[0] == '{' and params[params.len - 1] == '}' and
        std.mem.trim(u8, params[1 .. params.len - 1], " \t\r\n").len == 0;
}

fn clipboardParams(params: []const u8) bool {
    var scratch: [max_clipboard_params]u8 = undefined;
    return Bridge.clipboardText(params, &scratch) != null;
}

pub const NotificationParams = struct { title: []const u8, body: []const u8 };
pub const TrayParams = struct { label: []const u8 };
pub const ShortcutParams = struct { id: u32, modifiers: u32, key: u32 };
pub const ShortcutIdParams = struct { id: u32 };
pub const ExternalParams = struct { url: []const u8 };

/// Shell DTOs have flat, strictly named fields. Strings may borrow input or scratch.
pub fn decodeParams(comptime T: type, params: []const u8, scratch: []u8) ?T {
    const Field = std.meta.FieldEnum(T);
    const fields = scanObject(Field, params, true) orelse return null;
    var remaining = scratch;
    var result: T = undefined;
    const info = @typeInfo(T).@"struct";
    inline for (info.field_names, info.field_types) |name, FieldType| {
        const token = fields.get(@field(Field, name)) orelse return null;
        @field(result, name) = if (FieldType == []const u8) blk: {
            const value = decodeString(token, remaining) catch return null;
            if (value.ptr == remaining.ptr) remaining = remaining[value.len..];
            break :blk value;
        } else if (FieldType == u32) blk: {
            if (token.len == 0 or token.len > 10) return null;
            for (token) |char| if (!std.ascii.isDigit(char)) return null;
            break :blk std.fmt.parseInt(u32, token, 10) catch return null;
        } else unreachable;
    }
    return result;
}

const manifest = @import("manifest.zig");

fn notificationParams(params: []const u8) bool {
    var scratch: [318]u8 = undefined;
    const dto = decodeParams(NotificationParams, params, &scratch) orelse return false;
    return manifest.validText(dto.title, 63) and manifest.validText(dto.body, 255);
}

fn trayParams(params: []const u8) bool {
    var scratch: [127]u8 = undefined;
    const dto = decodeParams(TrayParams, params, &scratch) orelse return false;
    return manifest.validText(dto.label, 127);
}

fn shortcutParams(params: []const u8) bool {
    const dto = decodeParams(ShortcutParams, params, &.{}) orelse return false;
    return dto.modifiers & ~@as(u32, 0x400f) == 0 and dto.key != 0 and dto.key <= 0xff;
}

fn shortcutIdParams(params: []const u8) bool {
    return decodeParams(ShortcutIdParams, params, &.{}) != null;
}

fn externalParams(params: []const u8) bool {
    var scratch: [2048]u8 = undefined;
    const dto = decodeParams(ExternalParams, params, &scratch) orelse return false;
    return manifest.validExternalLink(dto.url);
}

/// The scanner stores container nesting in a bit stack, not on the call stack.
fn scanObject(comptime Field: type, input: []const u8, strict: bool) ?std.EnumArray(Field, ?[]const u8) {
    var depth: [max_message / 8 * 2]u8 = undefined;
    var stack: std.heap.FixedBufferAllocator = .init(&depth);
    var scanner = Scanner.initCompleteInput(stack.allocator(), input);
    defer scanner.deinit();
    if ((scanner.next() catch return null) != .object_begin) return null;

    var fields: std.EnumArray(Field, ?[]const u8) = .initFill(null);
    while (true) {
        const token = scanner.peekNextTokenType() catch return null;
        if (token == .object_end) break;
        if (token != .string) return null;
        const key_start = scanner.cursor;
        scanner.skipValue() catch return null;
        var key_buf: [maxFieldLength(Field)]u8 = undefined;
        const field = if (decodeString(input[key_start..scanner.cursor], &key_buf)) |key|
            std.meta.stringToEnum(Field, key)
        else |_|
            null;
        switch (scanner.peekNextTokenType() catch return null) {
            .object_end, .array_end, .end_of_document => return null,
            else => {},
        }
        const start = scanner.cursor;
        scanner.skipValue() catch return null;
        if (field) |field_name| {
            if (fields.get(field_name) != null) return null;
            fields.set(field_name, input[start..scanner.cursor]);
        } else if (strict) return null;
    }
    if ((scanner.next() catch return null) != .object_end) return null;
    if ((scanner.next() catch return null) != .end_of_document) return null;
    return fields;
}

fn maxFieldLength(comptime Field: type) usize {
    var length: usize = 0;
    for (@typeInfo(Field).@"enum".field_names) |name| length = @max(length, name.len);
    return length;
}

/// Decode a single string without allocation, borrowing plain strings and
/// using scratch only when the scanner reports escape fragments.
fn decodeString(input: []const u8, scratch: []u8) ![]const u8 {
    if (input.len == 0 or input[0] != '"') return error.ExpectedString;
    var scanner = Scanner.initCompleteInput(.failing, input);
    var writer: std.Io.Writer = .fixed(scratch);
    while (true) switch (try scanner.next()) {
        .string => |part| {
            if (part.len > scratch.len - writer.end) return error.WriteFailed;
            if (writer.end == 0) return part;
            try writer.writeAll(part);
            return writer.buffered();
        },
        .partial_string => |part| try writer.writeAll(part),
        .partial_string_escaped_1 => |part| try writer.writeAll(&part),
        .partial_string_escaped_2 => |part| try writer.writeAll(&part),
        .partial_string_escaped_3 => |part| try writer.writeAll(&part),
        .partial_string_escaped_4 => |part| try writer.writeAll(&part),
        else => return error.ExpectedString,
    };
}

/// WebView2 supplies a JSON string containing the grant, `:json:` and the
/// request. Keep its storage here until the queued ID has been copied out.
pub fn parseWebMessage(frame: []const u8, scratch: []u8, operations: []const @import("http_bridge.zig").Operation) Bridge.Parsed {
    const prefix_len = 32 + ":json:".len;
    const payload = decodeString(frame, scratch) catch |err| return .fail(null, switch (err) {
        error.WriteFailed => .message_too_large,
        else => .invalid_json,
    });
    if (payload.len < prefix_len) return .fail(null, .invalid_json);
    return Bridge.parseWith(payload[prefix_len..], operations);
}
