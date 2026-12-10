//! One UI-thread message pump for all desktop windows. The app owns its listener and lock.
const std = @import("std");
const backend = @import("host.zig");
const Host = backend.Host;
const Options = @import("options.zig").Options;
const Error = @import("error.zig").Error;
const windows = @import("window.zig");
const WindowId = windows.WindowId;
const Window = windows.Window;
const WindowSpec = windows.WindowSpec;
const manifest = @import("manifest.zig");
const service_api = @import("services.zig");
const Shell = service_api.ShellState;
const window_state = @import("window_state.zig");
const instance_protocol = @import("instance_request.zig");
const SingleInstance = backend.SingleInstance;

pub const RuntimeState = enum {
    created,
    starting,
    running,
    closing,
    stopped,
    failed,

    fn acceptsWindows(self: RuntimeState) bool {
        return self == .created or self == .running;
    }
};

pub const Runtime = struct {
    const Self = @This();
    const Entry = struct {
        id: WindowId,
        label: []const u8,
        host: Host,
        persist: bool,
    };
    const Transport = union(enum) {
        http: struct { port: u16, token: *const [64]u8, observer_port: u16 },
        static: []const u8,
        dev_server: u16,

        fn start(self: Transport, host: *Host) Error!void {
            return switch (self) {
                .http => |http| host.start(http.port, http.token, http.observer_port),
                .static => |html| host.startStatic(html),
                .dev_server => |port| host.startDevServer(port),
            };
        }
    };

    proc: std.process.Init,
    options: Options,
    entries: std.ArrayList(*Entry) = .empty,
    next_id: u64 = 0,
    lifecycle: RuntimeState = .created,
    transport: ?Transport = null,
    pending_focus: ?WindowId = null,
    shell: ?*Shell = null,
    pending_tray_show: ?WindowId = null,
    state_dir: ?std.Io.Dir = null,
    session_checkpoint_saved: bool = false,
    handoff: ?struct {
        instance: *SingleInstance,
        handle: *const fn (*Self, instance_protocol.Request) void,
    } = null,

    /// Keep Runtime at a stable address. Options' app ID and registrations are borrowed through deinit.
    pub fn init(self: *Self, proc: std.process.Init, options: Options) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        self.* = .{ .proc = proc, .options = options };
        errdefer self.deinit();
        _ = try self.add("main", options);
        if (!backend.windows) return;
        const grants = options.permissions;
        if (grants.tray or grants.notifications or grants.shortcuts) try self.ensureShell();
    }

    fn ensureShell(self: *Self) Error!void {
        if (self.shell != null) return;
        const shell = self.proc.gpa.create(Shell) catch return error.PlatformFailure;
        errdefer self.proc.gpa.destroy(shell);
        try shell.init();
        shell.session_checkpoint = .{ .context = self, .save = checkpointPlacements };
        self.shell = shell;
        for (self.entries.items) |entry| entry.host.window.shell = shell;
    }

    /// The owner lock outlives Runtime. Resolve requests against application policy.
    pub fn acceptInstanceRequests(self: *Self, instance: *SingleInstance, handle: *const fn (*Self, instance_protocol.Request) void) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        if (self.lifecycle != .created or self.handoff != null or !instance.isOwner()) return error.PlatformFailure;
        if (backend.windows) {
            try self.ensureShell();
            try self.shell.?.startInstancePolling();
        }
        try instance.listen();
        self.handoff = .{ .instance = instance, .handle = handle };
    }

    /// Select an open window or recreate main while the tray keeps Runtime alive.
    /// Foreground focus is best-effort; focusWindow reports explicit focus failures.
    pub fn activate(self: *Self) Error!WindowId {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.lifecycle.acceptsWindows()) return error.WindowClosed;
        for (self.entries.items) |entry| {
            if (entry.host.window.closing) continue;
            self.focusWindow(entry.id) catch |err| switch (err) {
                error.PlatformFailure => {}, // Windows can deny foreground focus to a background process.
                else => return err,
            };
            return entry.id;
        }
        if (!self.keepsAlive()) return error.WindowClosed;
        const id = try self.add("main", self.options);
        self.focusWindow(id) catch {};
        return id;
    }

    pub fn state(self: *const Self) RuntimeState {
        return self.lifecycle;
    }

    pub fn services(self: *const Self) @import("services.zig").Services {
        return service_api.Services.withShell(self.options.permissions, self.shell);
    }

    pub fn capabilities(self: *const Self) @import("capability.zig").Capabilities {
        return self.services().capabilities();
    }

    pub fn runtimeVersion(self: *const Self) []const u8 {
        if (!backend.available) return "";
        return if (self.entries.items.len > 0) self.entries.items[0].host.runtimeVersion() else "";
    }

    pub fn createWindow(self: *Self, spec: WindowSpec) Error!WindowId {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.lifecycle.acceptsWindows()) return error.WindowClosed;
        if (!manifest.validIdentifier(spec.label, 64) or !manifest.validText(spec.title, 256)) return error.PlatformFailure;
        for (self.entries.items) |entry| {
            if (std.ascii.eqlIgnoreCase(entry.label, spec.label)) return error.PlatformFailure;
        }
        var options = self.options;
        options.title = spec.title;
        options.width = spec.width;
        options.height = spec.height;
        options.min_width = spec.min_width;
        options.min_height = spec.min_height;
        options.resizable = spec.resizable;
        options.decorations = spec.decorations;
        options.restore_state = spec.restore_state;
        options.frontend.entry = spec.frontend_entry;
        return self.add(spec.label, options);
    }

    fn add(self: *Self, label: []const u8, options: Options) Error!WindowId {
        const allocator = self.proc.gpa;
        const serial = self.next_id;
        const next = std.math.add(u64, serial, 1) catch return error.PlatformFailure;
        self.entries.ensureUnusedCapacity(allocator, 1) catch return error.PlatformFailure;
        const entry = allocator.create(Entry) catch return error.PlatformFailure;
        errdefer allocator.destroy(entry);
        entry.id = @fromBackingInt(@intCast(serial));
        entry.label = allocator.dupe(u8, label) catch return error.PlatformFailure;
        errdefer allocator.free(entry.label);
        entry.persist = options.restore_state;
        try entry.host.init(self.proc, options, serial);
        if (backend.windows) {
            entry.host.window.shell = self.shell;
            entry.host.window.session_checkpoint = .{ .context = self, .save = checkpointPlacements };
        }
        errdefer entry.host.deinit();
        if (entry.persist) {
            if (self.openStateDir()) |dir| {
                if (window_state.load(dir, self.proc.io, label)) |saved| entry.host.window.restorePlacement(saved);
            }
        }
        if (self.transport) |transport| try transport.start(&entry.host);
        self.entries.appendAssumeCapacity(entry);
        self.next_id = next;
        return entry.id;
    }

    fn openStateDir(self: *Self) ?std.Io.Dir {
        if (self.state_dir) |dir| return dir;
        const path = @import("paths.zig").Paths.appData(self.proc.gpa, self.proc.io, self.options.app_id) catch return null;
        defer self.proc.gpa.free(path);
        const dir = std.Io.Dir.openDirAbsolute(self.proc.io, path, .{}) catch return null;
        self.state_dir = dir;
        return dir;
    }

    fn checkpointPlacements(context: *anyopaque) void {
        const self: *Self = @ptrCast(@alignCast(context));
        if (self.session_checkpoint_saved) return;
        self.session_checkpoint_saved = true;
        for (self.entries.items) |entry| self.savePlacement(entry);
    }

    fn savePlacement(self: *Self, entry: *const Entry) void {
        if (!entry.persist or entry.host.status != .ready) return;
        const dir = self.state_dir orelse return;
        const placement = entry.host.window.capturePlacement() orelse return;
        window_state.save(dir, self.proc.io, entry.label, placement) catch |err|
            std.log.warn("could not save desktop window placement: {s}", .{@errorName(err)});
    }

    fn find(self: *const Self, id: WindowId) ?*Entry {
        for (self.entries.items) |entry| {
            if (entry.id == id) return entry;
        }
        return null;
    }

    pub fn window(self: *const Self, id: WindowId) ?Window {
        if (!backend.available) return null;
        const entry = self.find(id) orelse return null;
        if (entry.host.window.closing) return null;
        return .{ .id = id, .label = entry.label, .ready = entry.host.status == .ready };
    }

    pub fn focusWindow(self: *Self, id: WindowId) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        if (!self.lifecycle.acceptsWindows()) return error.WindowClosed;
        const entry = self.find(id) orelse return error.WindowClosed;
        if (entry.host.window.closing) return error.WindowClosed;
        if (self.lifecycle == .created) {
            self.pending_focus = id;
        } else try entry.host.window.focus();
    }

    /// Idempotent. The pump tears down WebView before destroying its HWND.
    pub fn closeWindow(self: *Self, id: WindowId) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        if (self.find(id)) |entry| entry.host.window.closing = true;
    }

    pub fn requestQuit(self: *Self) void {
        switch (self.lifecycle) {
            .created, .starting, .running => self.lifecycle = .closing,
            .closing, .stopped, .failed => {},
        }
        if (backend.available) for (self.entries.items) |entry| {
            entry.host.window.closing = true;
        };
    }

    pub fn run(self: *Self, port: u16, token: *const [64]u8, observer_port: u16) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        return self.runWith(.{ .http = .{ .port = port, .token = token, .observer_port = observer_port } });
    }

    pub fn runStatic(self: *Self, html: []const u8) Error!void {
        if (!backend.available) return error.UnsupportedPlatform;
        return self.runWith(.{ .static = html });
    }

    /// Explicit Debug-only frontend transport. No native bridge or API credential.
    pub fn runDevServer(self: *Self, port: u16) Error!void {
        if (!backend.available or @import("builtin").mode != .debug) return error.UnsupportedPlatform;
        return self.runWith(.{ .dev_server = port });
    }

    fn runWith(self: *Self, transport: Transport) Error!void {
        if (self.lifecycle == .closing) {
            self.stopShell();
            self.clear();
            self.lifecycle = .stopped;
            return;
        }
        if (self.lifecycle != .created) return error.WindowClosed;
        self.lifecycle = .starting;
        errdefer {
            self.requestQuit();
            self.clear();
            self.stopShell();
            self.lifecycle = .failed;
        }
        self.transport = transport;
        defer self.transport = null;
        for (self.entries.items) |entry| {
            if (!entry.host.window.closing) try transport.start(&entry.host);
        }
        if (self.pending_focus) |id| {
            if (self.find(id)) |entry| {
                if (!entry.host.window.closing) try entry.host.window.focus();
            }
        }
        while (true) {
            if (self.sessionEnding()) self.requestQuit();
            self.dispatchShell();
            var i: usize = 0;
            var all_ready = true;
            while (i < self.entries.items.len) {
                const entry = self.entries.items[i];
                entry.host.update();
                if (backend.windows) {
                    if (self.pending_tray_show == entry.id and entry.host.status == .ready and !entry.host.window.closing) {
                        self.pending_tray_show = null;
                        entry.host.emitShell(.show);
                    }
                }
                if (entry.host.window.closing and entry.host.readyToClose()) {
                    if (!self.session_checkpoint_saved) self.savePlacement(entry);
                    const failure = entry.host.close();
                    self.drop(i);
                    if (failure) |err| return err;
                } else {
                    all_ready = all_ready and !entry.host.window.closing and entry.host.status == .ready;
                    i += 1;
                }
            }
            if (all_ready and self.entries.items.len != 0 and self.lifecycle == .starting) self.lifecycle = .running;
            if (self.entries.items.len == 0 and !self.keepsAlive()) break;
            if (self.lifecycle == .running) {
                if (self.handoff) |handoff| {
                    var buffer: [instance_protocol.max_frame]u8 = undefined;
                    if (handoff.instance.take(&buffer)) |request| handoff.handle(self, request);
                    if (self.lifecycle == .closing) break;
                }
            }
            if (!try Host.pump()) break;
        }
        self.requestQuit();
        self.clear();
        self.stopShell();
        self.lifecycle = .stopped;
    }

    fn sessionEnding(self: *const Self) bool {
        if (!backend.windows) return false;
        if (self.shell) |shell| if (shell.session_ending) return true;
        for (self.entries.items) |entry| if (entry.host.window.session_ending) return true;
        return false;
    }

    fn keepsAlive(self: *const Self) bool {
        if (!backend.windows) return false;
        return self.lifecycle != .closing and self.options.keep_runtime_alive and
            (if (self.shell) |shell| shell.trayActive() else false);
    }

    fn stopShell(self: *Self) void {
        if (!backend.windows) return;
        if (self.shell) |shell| {
            shell.deinit();
            self.proc.gpa.destroy(shell);
            self.shell = null;
        }
    }

    fn dispatchShell(self: *Self) void {
        if (!backend.windows) return;
        const shell = self.shell orelse return;
        while (shell.take()) |action| {
            if (self.lifecycle == .closing) break;
            switch (action) {
                .exit => self.requestQuit(),
                .show => {
                    const id = self.activate() catch continue;
                    const entry = self.find(id).?;
                    if (entry.host.status == .ready) entry.host.emitShell(action) else self.pending_tray_show = id;
                },
                .notification, .shortcut => {
                    for (self.entries.items) |entry| entry.host.emitShell(action);
                },
            }
        }
    }

    fn drop(self: *Self, i: usize) void {
        const entry = self.entries.orderedRemove(i);
        if (self.pending_tray_show == entry.id) self.pending_tray_show = null;
        entry.host.deinit();
        self.proc.gpa.free(entry.label);
        self.proc.gpa.destroy(entry);
    }

    fn clear(self: *Self) void {
        while (self.entries.items.len != 0) self.drop(self.entries.items.len - 1);
    }

    pub fn deinit(self: *Self) void {
        if (backend.available) {
            self.clear();
            self.stopShell();
            self.entries.deinit(self.proc.gpa);
            if (self.state_dir) |dir| dir.close(self.proc.io);
        }
        self.* = undefined;
    }
};
