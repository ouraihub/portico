//! GTK main-thread host. The page never receives the native HTTP credential.
const std = @import("std");
const Options = @import("../../options.zig").Options;
const Error = @import("../../error.zig").Error;
const protocol = @import("../../bridge.zig");
const Bridge = protocol.Bridge;
const services = @import("../../services.zig");
const caps = @import("../../capability.zig");
const manifest = @import("../../manifest.zig");
const Paths = @import("../../paths.zig").Paths;
const loopback = @import("loopback.zig");
const Self = @This();
const Io = std.Io;
const native_window = @import("window.zig");
const View = native_window.View;

const Callbacks = extern struct {
    document: *const fn (*Self, ?[*:0]const u8) callconv(.c) c_int,
    load: *const fn (*Self, c_int) callconv(.c) void,
    message: *const fn (*Self, [*]const u8, usize) callconv(.c) void,
    close: *const fn (*Self) callconv(.c) void,
};
const callbacks: Callbacks = .{ .document = checkDocument, .load = onLoad, .message = onMessage, .close = onClose };

extern fn portico_linux_new(*Self, *const Callbacks, [*:0]const u8, c_int, c_int, c_int, c_int, c_int, c_int, c_int, [*:0]const u8) ?*View;
extern fn portico_linux_start(*View, [*:0]const u8, c_uint, c_int) c_int;
extern fn portico_linux_eval(*View, [*]const u8, usize) void;
extern fn portico_linux_pump() void;
extern fn portico_linux_destroy(*View) void;
extern fn portico_linux_minimize(*View) void;
extern fn portico_linux_maximize(*View, c_int) void;
extern fn portico_linux_version(*[32]u8, usize) usize;
extern fn portico_linux_parent(*View) *anyopaque;
const Window = native_window.Window;
const Mode = enum(c_int) { static, dev, production };
const Job = struct {
    done: std.atomic.Value(bool) = .init(false),
    id: [protocol.max_encoded_id]u8 = undefined,
    id_len: usize = 0,
    path: [2050]u8 = undefined,
    body: [protocol.max_clipboard_params]u8 = undefined,
    body_len: usize = 0,
    fixture: bool = false,
    redirect: bool = false,
    result: loopback.Result = undefined,
};
allocator: std.mem.Allocator,
io: Io,
options: Options,
window: Window,
version: [32]u8 = undefined,
version_len: usize = 0,
status: enum { created, waiting, ready, stopped } = .created,
failure: ?Error = null,
mode: Mode = .static,
port: u16 = 0,
observer: u16 = 0,
token: [64]u8 = @splat(0),
deadline: Io.Clock.Timestamp = undefined,
origin_buf: [32]u8 = undefined,
origin_len: usize = 0,
challenge: ?[32]u8 = null,
nonce: ?[32]u8 = null,
job: Job = .{},
worker: ?Io.Future(anyerror!void) = null,
last_width: i32 = 0,
last_height: i32 = 0,
last_focus: ?bool = null,
close_notified: bool = false,
queued: [protocol.max_message]u8 = undefined,
queued_len: usize = 0,
worker_deadline: Io.Clock.Timestamp = undefined,

pub fn init(self: *Self, proc: std.process.Init, opts: Options, _: u64) Error!void {
    if (!manifest.validAppId(opts.app_id) or !manifest.validText(opts.title, 256) or opts.frontend.navigation_timeout_ms == 0) return error.PlatformFailure;
    if (!manifest.validEntry(opts.frontend.entry) or opts.security.allow_external_navigation or opts.security.allow_new_windows or opts.security.devtools) return error.SourceDenied;
    for (opts.frontend.documents) |wide| {
        var buf: [2048]u8 = undefined;
        const doc = asciiPath(wide, &buf) orelse return error.SourceDenied;
        const wildcard = std.mem.endsWith(u8, doc, "/*");
        const base = if (wildcard) doc[0 .. doc.len - 1] else doc;
        if (!manifest.validEntry(base) or (wildcard and base.len == 1)) return error.SourceDenied;
    }
    const a = proc.gpa;
    const title = a.dupeSentinel(u8, opts.title, 0) catch return error.PlatformFailure;
    defer a.free(title);
    const profile = try Paths.webviewData(a, proc.io, opts.app_id);
    defer a.free(profile);
    const profile_z = a.dupeSentinel(u8, profile, 0) catch return error.PlatformFailure;
    defer a.free(profile_z);
    const min_width = std.math.cast(i32, opts.min_width) orelse return error.PlatformFailure;
    const min_height = std.math.cast(i32, opts.min_height) orelse return error.PlatformFailure;
    const width = std.math.cast(i32, @max(opts.width, opts.min_width)) orelse return error.PlatformFailure;
    const height = std.math.cast(i32, @max(opts.height, opts.min_height)) orelse return error.PlatformFailure;
    if (width == 0 or height == 0) return error.PlatformFailure;
    self.* = .{ .allocator = a, .io = proc.io, .options = opts, .window = .{ .min_width = min_width, .min_height = min_height } };
    self.version_len = portico_linux_version(&self.version, self.version.len);
    if (self.version_len == 0) return error.RuntimeMissing;
    self.window.view = portico_linux_new(self, &callbacks, title, width, height, min_width, min_height, @intFromBool(opts.resizable), @intFromBool(opts.decorations), @intFromBool(opts.center), profile_z) orelse return error.PlatformFailure;
}
pub fn runtimeVersion(self: *const Self) []const u8 {
    return self.version[0..self.version_len];
}

pub fn startStatic(self: *Self, html: []const u8) Error!void {
    if (html.len == 0 or html.len > 2 * 1024 * 1024 or std.mem.indexOfScalar(u8, html, 0) != null) return error.PlatformFailure;
    const z = self.allocator.dupeSentinel(u8, html, 0) catch return error.PlatformFailure;
    defer self.allocator.free(z);
    try self.launch(z);
}

pub fn start(self: *Self, port: u16, token: *const [64]u8, observer: u16) Error!void {
    if (!hex(token)) return error.SourceDenied;
    self.mode = .production;
    self.token = token.*;
    self.observer = observer;
    try self.startLoopback(port);
}

pub fn startDevServer(self: *Self, port: u16) Error!void {
    self.mode = .dev;
    try self.startLoopback(port);
}

fn startLoopback(self: *Self, port: u16) Error!void {
    if (port == 0) return error.SourceDenied;
    self.port = port;
    const origin = std.fmt.bufPrint(&self.origin_buf, "http://127.0.0.1:{d}", .{port}) catch unreachable;
    self.origin_len = origin.len;
    var buffer: [2081]u8 = undefined;
    const uri = std.mem.printSentinel(&buffer, "{s}{s}", .{ origin, self.options.frontend.entry }, 0) catch return error.SourceDenied;
    try self.launch(uri);
}

fn launch(self: *Self, content: [:0]const u8) Error!void {
    if (self.status != .created or self.window.closing) return error.WindowClosed;
    const view = self.window.view orelse return error.WindowClosed;
    self.status = .waiting;
    self.deadline = .fromNow(self.io, .{ .clock = .awake, .raw = .fromMilliseconds(self.options.frontend.navigation_timeout_ms) });
    if (self.window.restore_maximized and self.options.resizable) portico_linux_maximize(view, 1);
    if (portico_linux_start(view, content, self.port, @backingInt(self.mode)) == 0) return error.PlatformFailure;
}

pub fn pump() Error!bool {
    portico_linux_pump();
    return true;
}

fn hex(value: []const u8) bool {
    for (value) |byte| if (!std.ascii.isHex(byte)) return false;
    return true;
}

fn asciiPath(wide: [*:0]const u16, out: []u8) ?[]const u8 {
    const units = std.mem.span(wide);
    if (units.len > out.len) return null;
    for (units, out[0..units.len]) |unit, *byte| {
        if (unit > 127) return null;
        byte.* = @intCast(unit);
    }
    return out[0..units.len];
}

fn document(self: *const Self, uri: []const u8) bool {
    if (self.mode == .static) return std.mem.eql(u8, uri, "about:blank");
    const origin = self.origin_buf[0..self.origin_len];
    if (!std.mem.startsWith(u8, uri, origin)) return false;
    const path = uri[origin.len..];
    if (self.mode == .dev) return path.len != 0 and path[0] == '/';
    if (!manifest.validEntry(path)) return false;
    if (std.mem.eql(u8, self.options.frontend.entry, path)) return true;
    for (self.options.frontend.documents) |wide| {
        var buf: [2048]u8 = undefined;
        const trusted = asciiPath(wide, &buf) orelse continue;
        if (std.mem.endsWith(u8, trusted, "/*")) {
            const prefix = trusted[0 .. trusted.len - 1];
            if (path.len > prefix.len and std.mem.startsWith(u8, path, prefix)) return true;
        } else if (std.mem.eql(u8, trusted, path)) return true;
    }
    return false;
}

fn checkDocument(self: *Self, uri: ?[*:0]const u8) callconv(.c) c_int {
    return @intFromBool(self.document(std.mem.span(uri orelse return 0)));
}

fn onLoad(self: *Self, phase: c_int) callconv(.c) void {
    switch (phase) {
        -1 => {
            self.failure = error.PlatformFailure;
            self.window.closing = true;
        },
        0 => self.invalidate(),
        3 => {
            if (self.window.closing) return;
            self.status = .ready;
            if (self.mode != .production) return;
            var random: [16]u8 = undefined;
            self.io.randomSecure(&random) catch {
                onLoad(self, -1);
                return;
            };
            self.challenge = std.fmt.bytesToHex(random, .lower);
            var script: [80]u8 = undefined;
            self.eval(std.fmt.bufPrint(&script, "globalThis.porticoStart?.('{s}')", .{&self.challenge.?}) catch unreachable);
        },
        else => {},
    }
}

fn onClose(self: *Self) callconv(.c) void {
    self.window.closing = true;
}

fn invalidate(self: *Self) void {
    self.nonce = null;
    self.challenge = null;
    self.last_width = 0;
    self.last_height = 0;
    self.last_focus = null;
    std.crypto.secureZero(u8, self.queued[0..self.queued_len]);
    self.queued_len = 0;
    self.cancelWorker();
}

fn eval(self: *const Self, script: []const u8) void {
    if (self.window.view) |view| portico_linux_eval(view, script.ptr, script.len);
}

fn reply(self: *const Self, json: []const u8) void {
    const nonce = self.nonce orelse return;
    var scratch: [6 * 9300]u8 = undefined;
    var out: Io.Writer = .fixed(&scratch);
    out.print("globalThis.porticoReceive?.('{s}',JSON.parse(", .{&nonce}) catch return;
    std.json.Stringify.value(json, .{ .emit_nonportable_numbers_as_strings = false }, &out) catch return;
    out.writeAll("))") catch return;
    self.eval(out.buffered());
}

fn respond(self: *const Self, id: ?Bridge.Id, failure: ?protocol.ErrorCode) void {
    var out: [protocol.max_response]u8 = undefined;
    self.reply(Bridge.response(&out, id, failure) catch return);
}

fn valueReply(self: *const Self, id: ?Bridge.Id, json: []const u8) void {
    var scratch: [9100]u8 = undefined;
    self.reply(std.fmt.bufPrint(&scratch, "{{\"id\":{s},\"ok\":true,\"result\":{s}}}", .{ if (id) |x| x.json else "null", json }) catch return);
}

fn capabilities(self: *const Self, id: ?Bridge.Id) void {
    var scratch: [512]u8 = undefined;
    var w: Io.Writer = .fixed(&scratch);
    const matrix = services.capabilitiesFor(self.options.permissions);
    w.writeByte('{') catch unreachable;
    for (std.enums.values(caps.Capability), 0..) |cap, i| {
        w.print("{s}\"{s}\":\"{s}\"", .{ if (i == 0) "" else ",", @tagName(cap), @tagName(matrix.get(cap)) }) catch unreachable;
    }
    if (matrix.get(.paths) == .available) w.writeAll(",\"pathKinds\":[\"app_data\",\"cache\",\"logs\"]") catch unreachable;
    w.writeByte('}') catch unreachable;
    self.valueReply(id, w.buffered());
}

fn onMessage(self: *Self, bytes: [*]const u8, len: usize) callconv(.c) void {
    if (self.mode != .production or self.status != .ready or self.window.closing or len < 33 or bytes[32] != ':') return;
    const token = bytes[0..32];
    if (!hex(token)) return;
    const payload = bytes[33..len];
    const challenge = self.challenge orelse return;
    if (self.nonce == null) {
        if (!std.mem.eql(u8, payload, &challenge)) return;
        self.nonce = token[0..32].*;
        var grant: [48]u8 = undefined;
        self.reply(if (self.observer == 0)
            std.fmt.bufPrint(&grant, "\"doc:{s}\"", .{&challenge}) catch unreachable
        else
            std.fmt.bufPrint(&grant, "\"doc:{s}:{d}\"", .{ &challenge, self.observer }) catch unreachable);
        return;
    }
    if (!std.mem.eql(u8, token, &self.nonce.?) or !std.mem.startsWith(u8, payload, &challenge)) return;
    const frame = payload[32..];
    if (std.mem.startsWith(u8, frame, ":cancel:")) {
        const id = frame[":cancel:".len..];
        const encoded = self.job.id[0..self.job.id_len];
        if (encoded.len == id.len + 2 and std.mem.eql(u8, encoded[1 .. encoded.len - 1], id)) self.cancelWorker();
        return;
    }
    if (!std.mem.startsWith(u8, frame, ":json:")) return;
    const message = frame[":json:".len..];
    const parsed = Bridge.parseWith(message, self.options.http_operations);
    switch (parsed.outcome) {
        .failure => |code| self.respond(parsed.id, code),
        .request => {
            if (self.queued_len != 0) return self.respond(parsed.id, .bridge_busy);
            @memcpy(self.queued[0..message.len], message);
            self.queued_len = message.len;
        },
    }
}

fn serviceFailure(err: Error) protocol.ErrorCode {
    return switch (err) {
        error.PermissionDenied => .permission_denied,
        error.UnsupportedPlatform => .capability_unavailable,
        else => .platform_failure,
    };
}

fn dispatch(self: *Self, id: Bridge.Id, req: Bridge.Request) void {
    const grants = self.options.permissions;
    if (protocol.nativePermission(req.command)) |cap| {
        switch (services.capabilitiesFor(grants).get(cap)) {
            .denied => return self.respond(id, .permission_denied),
            .unavailable => return self.respond(id, .capability_unavailable),
            .available => {},
        }
    }
    const view = self.window.view orelse return;
    const svc = services.Services.init(grants);
    var scratch: [protocol.max_clipboard_params]u8 = undefined;
    switch (req.command) {
        .window_minimize => portico_linux_minimize(view),
        .window_toggle_maximize => {
            if (!self.options.resizable) return self.respond(id, .permission_denied);
            portico_linux_maximize(view, @intFromBool(!self.window.geometry().maximized));
        },
        .window_close => self.window.closing = true,
        .clipboard_write => svc.clipboard.write(Bridge.clipboardText(req.params, &scratch) orelse return self.respond(id, .invalid_params)) catch |err| return self.respond(id, serviceFailure(err)),
        .shell_open_external => {
            const dto = protocol.decodeParams(protocol.ExternalParams, req.params, &scratch) orelse return self.respond(id, .invalid_params);
            services.openExternal(grants, self.options.external_links, dto.url) catch |err| return self.respond(id, serviceFailure(err));
        },
        .dialog_open_file, .dialog_save_file, .dialog_select_folder => {
            const generation = self.challenge.?;
            const kind: services.Dialogs.Kind = switch (req.command) {
                .dialog_open_file => .open_file,
                .dialog_save_file => .save_file,
                else => .select_folder,
            };
            const result = @import("services.zig").pick(self.allocator, portico_linux_parent(view), @backingInt(kind));
            const file = result catch |err| {
                if (self.sameDocument(generation)) self.respond(id, serviceFailure(err));
                return;
            };
            if (file) |path| {
                defer self.allocator.free(path);
                if (!self.sameDocument(generation)) return;
                var out: Io.Writer = .fixed(&scratch);
                std.json.Stringify.value(path, .{}, &out) catch return self.respond(id, .platform_failure);
                return self.valueReply(id, out.buffered());
            }
            if (!self.sameDocument(generation)) return;
        },
        .runtime_capabilities => return self.capabilities(id),
        .fixture_read, .fixture_write, .fixture_redirect, .fixture_slow, .http_post => return self.startWorker(id, req),
        .notification_show, .tray_create, .tray_update, .tray_destroy, .shortcut_register, .shortcut_unregister => return self.respond(id, .capability_unavailable),
    }
    self.respond(id, null);
}

fn sameDocument(self: *const Self, expected: [32]u8) bool {
    return !self.window.closing and self.nonce != null and std.mem.eql(u8, &expected, &(self.challenge orelse return false));
}

fn startWorker(self: *Self, id: Bridge.Id, req: Bridge.Request) void {
    if (self.worker != null) return self.respond(id, .bridge_busy);
    if ((req.command == .fixture_redirect or req.command == .fixture_slow) and self.observer == 0) return self.respond(id, .capability_unavailable);
    const path = switch (req.command) {
        .fixture_redirect => "/api/redirect",
        .fixture_slow => "/api/slow",
        .http_post => asciiPath(req.path.?, &self.job.path) orelse return self.respond(id, .request_failed),
        else => "/api/health",
    };
    const payload: ?[]const u8 = switch (req.command) {
        .fixture_write => "{\"value\":7}",
        .http_post => req.params,
        else => null,
    };
    @memcpy(self.job.id[0..id.json.len], id.json);
    self.job.id_len = id.json.len;
    self.job.body_len = if (payload) |body| body.len else 0;
    if (payload) |body| @memcpy(self.job.body[0..body.len], body);
    self.job.fixture = req.command != .http_post;
    self.job.redirect = req.command == .fixture_redirect;
    self.job.done.store(false, .monotonic);
    const body = if (payload != null) self.job.body[0..self.job.body_len] else null;
    self.worker_deadline = .fromNow(self.io, .{ .clock = .awake, .raw = .fromSeconds(2) });
    self.worker = self.io.concurrent(work, .{ self, if (body != null) std.http.Method.POST else .GET, path, body }) catch {
        self.wipeJob();
        return self.respond(id, .request_failed);
    };
}

fn work(self: *Self, method: std.http.Method, path: []const u8, body: ?[]u8) anyerror!void {
    defer self.job.done.store(true, .release);
    try loopback.exchange(self.io, self.port, &self.token, method, path, body, &self.job.result);
}

fn wipeJob(self: *Self) void {
    std.crypto.secureZero(u8, self.job.body[0..self.job.body_len]);
    std.crypto.secureZero(u8, &self.job.result.bytes);
    self.job.body_len = 0;
    self.job.id_len = 0;
}
fn cancelWorker(self: *Self) void {
    if (self.worker) |*worker| {
        worker.cancel(self.io) catch {};
        self.worker = null;
        self.wipeJob();
    }
}

fn finishWorker(self: *Self) void {
    const worker = if (self.worker) |*f| f else return;
    if (!self.job.done.load(.acquire)) {
        if (self.worker_deadline.durationFromNow(self.io).raw.nanoseconds <= 0) {
            self.respond(.{ .json = self.job.id[0..self.job.id_len] }, .request_failed);
            self.cancelWorker();
        }
        return;
    }
    const id: Bridge.Id = .{ .json = self.job.id[0..self.job.id_len] };
    defer {
        self.worker = null;
        self.wipeJob();
    }
    worker.await(self.io) catch return self.respond(id, .request_failed);
    const result = &self.job.result;
    const data = result.bytes[0..result.len];
    if (self.job.redirect and result.status == .see_other) return self.respond(id, null);
    if (result.status.class() != .success) return self.respond(id, switch (result.status) {
        .bad_request => .invalid_params,
        .unauthorized => .authentication_failed,
        .forbidden => .permission_denied,
        .too_many_requests => .rate_limited,
        else => .request_failed,
    });
    if (self.job.fixture) return self.respond(id, if (std.mem.eql(u8, data, "{\"status\":\"ok\"}")) null else .request_failed);
    if (!(std.json.validate(self.allocator, data) catch false)) return self.respond(id, .request_failed);
    self.valueReply(id, data);
}

fn event(self: *const Self, name: []const u8, payload: []const u8) void {
    const challenge = self.challenge orelse return;
    var scratch: [256]u8 = undefined;
    self.reply(std.fmt.bufPrint(&scratch, "{{\"document\":\"{s}\",\"event\":\"{s}\",\"payload\":{s}}}", .{ &challenge, name, payload }) catch unreachable);
}

pub fn update(self: *Self) void {
    if (self.window.closing) return;
    if (self.status == .waiting and self.deadline.durationFromNow(self.io).raw.nanoseconds <= 0) return onLoad(self, -1);
    self.finishWorker();
    if (self.queued_len != 0) {
        var message: [protocol.max_message]u8 = undefined;
        const frame = message[0..self.queued_len];
        @memcpy(frame, self.queued[0..self.queued_len]);
        std.crypto.secureZero(u8, self.queued[0..self.queued_len]);
        self.queued_len = 0;
        defer std.crypto.secureZero(u8, frame);
        const parsed = Bridge.parseWith(frame, self.options.http_operations);
        self.dispatch(parsed.id.?, parsed.outcome.request);
    }
    if (self.nonce == null or !self.options.permissions.window) return;
    const g = self.window.geometry();
    if (g.width != self.last_width or g.height != self.last_height) {
        self.last_width = g.width;
        self.last_height = g.height;
        var scratch: [64]u8 = undefined;
        self.event("window.resized", std.fmt.bufPrint(&scratch, "{{\"width\":{d},\"height\":{d}}}", .{ g.width, g.height }) catch unreachable);
    }
    if (self.last_focus != g.focused) {
        self.last_focus = g.focused;
        self.event("window.focused", if (g.focused) "true" else "false");
    }
}

pub fn readyToClose(self: *Self) bool {
    if (!self.close_notified and self.nonce != null and self.options.permissions.window) {
        self.close_notified = true;
        self.event("window.beforeClose", "null");
        return false;
    }
    return true;
}

pub fn close(self: *Self) ?Error {
    self.window.closing = true;
    self.invalidate();
    std.crypto.secureZero(u8, &self.token);
    if (self.window.view) |view| {
        self.window.view = null;
        portico_linux_destroy(view);
    }
    self.status = .stopped;
    return self.failure;
}

pub fn deinit(self: *Self) void {
    _ = self.close();
    self.* = undefined;
}
