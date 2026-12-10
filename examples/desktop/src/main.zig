const std = @import("std");
const windows = @import("builtin").os.tag == .windows;
const desktop = @import("portico_desktop");
const App = @import("app").App;

pub fn main(init: std.process.Init) u8 {
    runExample(init) catch |err| {
        const message = if (windows and err == error.RuntimeMissing)
            "runtime_missing: Install Microsoft Edge WebView2 Evergreen Runtime."
        else
            @errorName(err);
        std.debug.print("{s}\n", .{message});
        return 1;
    };
    return 0;
}

fn runExample(init: std.process.Init) !void {
    const args = try init.minimal.args.toSlice(init.arena.allocator());
    if (args.len == 2 and std.mem.eql(u8, args[1], "--clipboard-smoke")) {
        const service = desktop.Services.init(.{ .clipboard = true, .clipboard_read = true }).clipboard;
        const sample = "Portico clipboard — 示例";
        service.write(sample) catch return error.ClipboardSmokeWriteFailed;
        const text = (service.read(init.gpa) catch return error.ClipboardSmokeReadFailed) orelse return error.ClipboardEmpty;
        defer init.gpa.free(text);
        if (!std.mem.eql(u8, text, sample)) return error.ClipboardMismatch;
        std.debug.print("clipboard_service=unicode_roundtrip\n", .{});
        return;
    }
    const static = args.len == 2 and std.mem.eql(u8, args[1], "--static");
    const deep_link = args.len == 2 and std.mem.eql(u8, args[1], "--deep-link");
    const transport_probe = args.len == 2 and std.mem.eql(u8, args[1], "--transport-probe");
    const deny_native = args.len == 2 and std.mem.eql(u8, args[1], "--deny-native");
    const multi_window = args.len == 2 and std.mem.eql(u8, args[1], "--multi-window");
    const shell = args.len == 2 and std.mem.eql(u8, args[1], "--shell-smoke");
    const lifecycle = args.len == 2 and std.mem.eql(u8, args[1], "--lifecycle-smoke");
    const handoff = args.len == 3 and std.mem.eql(u8, args[1], "--handoff");
    if (@import("example_options").dev_frontend and args.len == 2 and std.mem.eql(u8, args[1], "--dev-fixture"))
        return runDevFixture(init);
    const dev = @import("example_options").dev_frontend and args.len == 2 and std.mem.eql(u8, args[1], "--dev-frontend");
    if (args.len != 1 and !static and !deep_link and !transport_probe and !deny_native and !multi_window and !shell and !dev and !lifecycle and !handoff)
        return error.InvalidArgument;
    const options: desktop.Options = .{
        .app_id = init.environ_map.get("PORTICO_TEST_APP_ID") orelse if (dev) "org.portico.desktop-example.dev" else "org.portico.desktop-example",
        .title = "Portico Desktop",
        .restore_state = lifecycle,
        .frontend = .{ .entry = if (deep_link) "/workbench/details" else "/" },
        .permissions = .{
            .window = !deny_native and !dev,
            .clipboard = !deny_native and !dev,
            .paths = !deny_native and !dev,
            .file_dialog = shell,
            .tray = windows and (shell or lifecycle),
            .shortcuts = windows and (shell or lifecycle),
            .notifications = windows and shell,
            .external_links = shell,
        },
        .keep_runtime_alive = windows and (shell or lifecycle),
        .external_links = if (shell) &.{"https://example.com/"} else &.{},
    };
    var lifecycle_finished = false;
    defer if (lifecycle_finished) std.debug.print("lifecycle_cleanup_complete\n", .{});
    var instance = try desktop.SingleInstance.acquire(init.gpa, options.app_id);
    defer instance.deinit();
    if (!instance.isOwner()) {
        if (handoff) {
            const request: desktop.InstanceRequest = if (std.mem.eql(u8, args[2], "activate")) .activate else if (std.mem.eql(u8, args[2], "details")) .{ .open_deep_link = "/workbench/details" } else if (std.mem.eql(u8, args[2], "new")) .{ .new_window = "details" } else if (std.mem.eql(u8, args[2], "denied")) .{ .open_deep_link = "/unapproved" } else return error.InvalidArgument;
            try instance.send(request);
            std.debug.print("handoff_sent\n", .{});
            return;
        }
        std.debug.print("already_running: window_found={}\n", .{instance.activateExisting()});
        return;
    }
    if (handoff) return error.NoRunningInstance;

    var runtime: desktop.Runtime = undefined;
    runtime.init(init, options) catch |err| {
        if (!windows and err == error.PlatformFailure)
            std.debug.print("Could not initialize WebKitGTK; ensure a graphical session is available.\n", .{});
        return err;
    };
    defer runtime.deinit();
    if (lifecycle or !windows) try runtime.acceptInstanceRequests(&instance, handleInstanceRequest);
    if (windows and lifecycle) {
        try runtime.services().tray.create("Portico Lifecycle");
        try runtime.services().shortcuts.register(42, 3, 0x79);
    }
    std.debug.print("runtime={s}\n", .{runtime.runtimeVersion()});
    if (static) return runtime.runStatic(@embedFile("index.html"));
    if (multi_window) {
        const second = try runtime.createWindow(.{ .label = "details", .title = "Portico Details", .frontend_entry = "/workbench/details" });
        try runtime.focusWindow(.primary);
        if (runtime.window(second) == null) return error.WindowClosed;
    }

    if (dev) return runtime.runDevServer(try devPort(init, "PORTICO_DEV_VITE_PORT"));

    // The integration harness may supply a second, isolated loopback listener.
    const observer_port = if (transport_probe) try devPort(init, "PORTICO_TEST_OBSERVER_PORT") else 0;
    var redirect_buffer: [48]u8 = undefined;
    const probe_location = if (observer_port == 0) "" else try std.fmt.bufPrint(
        &redirect_buffer,
        "http://127.0.0.1:{d}/protected",
        .{observer_port},
    );
    var app = try App.initWith(init, .{
        .host = "127.0.0.1",
        .port = 0,
        .max_requests_per_connection = 1,
    }, .{ .probe = .{ .probe_location = probe_location, .io = init.io } });
    defer app.deinit();
    var guard = try desktop.security.Guard.init(init.io, app.port());
    defer std.crypto.secureZero(u8, &guard.token);
    try app.setRequestGuard(.{ .context = &guard, .check = desktop.security.Guard.check });
    try app.start();
    defer app.stop();

    std.debug.print("listening_port={d}\n", .{app.port()});
    try runtime.run(app.port(), &guard.token, observer_port);
    lifecycle_finished = lifecycle;
}

fn handleInstanceRequest(runtime: *desktop.Runtime, request: desktop.InstanceRequest) void {
    switch (request) {
        .activate => {
            _ = runtime.activate() catch return;
        },
        .open_deep_link => |path| {
            if (!std.mem.eql(u8, path, "/workbench/details")) {
                std.debug.print("handoff_denied\n", .{});
                return;
            }
            openDetails(runtime);
        },
        .new_window => |label| {
            if (!std.mem.eql(u8, label, "details")) return;
            openDetails(runtime);
        },
    }
    std.debug.print("handoff_handled\n", .{});
}

fn openDetails(runtime: *desktop.Runtime) void {
    const id = runtime.createWindow(.{ .label = "details", .title = "Portico Details", .restore_state = true, .frontend_entry = "/workbench/details" }) catch return;
    runtime.focusWindow(id) catch {};
    std.debug.print("handoff_window_created\n", .{});
}

fn devPort(init: std.process.Init, name: []const u8) !u16 {
    return parsePort(init.environ_map.get(name) orelse return error.InvalidArgument);
}

fn parsePort(value: []const u8) !u16 {
    for (value) |byte| if (!std.ascii.isDigit(byte)) return error.InvalidArgument;
    const port = try std.fmt.parseInt(u16, value, 10);
    if (port == 0) return error.InvalidArgument;
    return port;
}

fn runDevFixture(init: std.process.Init) !void {
    var fixture = try @import("app").DevApp.initWith(init, .{
        .host = "127.0.0.1",
        .port = 0,
        .max_requests_per_connection = 1,
    }, .{});
    defer fixture.deinit();
    // Hold the bound socket while the launcher starts Vite on its own port.
    std.debug.print("fixture_port={d}\n", .{fixture.port()});
    var buffer: [256]u8 = undefined;
    var input = std.Io.File.stdin().readerStreaming(init.io, &buffer);
    const line = try input.interface.takeDelimiter('\n') orelse return error.InvalidArgument;
    const vite_port = try parsePort(std.mem.trimEnd(u8, line, "\r"));
    if (vite_port == fixture.port()) return error.InvalidArgument;
    const guard: @import("app").DevGuard = .{ .port = fixture.port(), .vite_port = vite_port };
    try fixture.setRequestGuard(.{ .context = &guard, .check = @import("app").DevGuard.check });
    try fixture.start();
    defer fixture.stop();
    std.debug.print("fixture_ready\n", .{});
    // The launcher owns stdin; closing it stops the fixture.
    _ = try input.interface.discardRemaining();
}
