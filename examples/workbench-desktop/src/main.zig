const std = @import("std");
const portico = @import("portico");
const desktop = @import("portico_desktop");
const acceptance = @import("workbench_options").acceptance;
const db = @import("dao/db.zig");
const session = @import("service/session.zig");
const config = @import("config.zig");
const panel = @import("online_panel.zig");
const tunnel_mod = @import("tunnel.zig");
const log_panel = @import("log_panel.zig");
const Guard = @import("host_guard.zig").Guard;

const Spec = portico.Spec{
    .config = config.Config,
    .beans = &.{ db.Db, session.Session, panel.Panel },
    .middleware = &.{portico.mw.TraceId},
    .request_logging = true,
    .quiet_request_routes = &.{ tunnel_mod.route, log_panel.route },
};
const App = blk: {
    @setEvalBranchQuota(100_000);
    break :blk portico.App(Spec, portico.collectRoutes(Spec, &.{
        @import("controller/page.zig").Pages,
        @import("controller/account.zig").Account,
        @import("controller/workspace.zig").Workspace,
        @import("controller/tasks.zig").Tasks,
        @import("controller/tasks.zig").Projects,
        @import("controller/records.zig").Appointments,
        @import("controller/records.zig").Entries,
        @import("controller/records.zig").Messages,
        @import("controller/records.zig").Settings,
        panel.Panel,
        tunnel_mod.Controller,
        log_panel.Controller,
    }));
};

pub fn main(init: std.process.Init) u8 {
    run(init) catch |err| {
        const hint = switch (err) {
            error.AddressInUse => "Close the other program using the loopback port (8086 by default), then restart Workbench.",
            error.AccessDenied => "Check data directory permissions and whether the loopback port (8086 by default) is occupied or reserved by Windows.",
            error.RuntimeMissing => "Install Microsoft Edge WebView2 Evergreen Runtime.",
            error.PlatformFailure => "Keep WebView2Loader.dll beside the program, check Evergreen Runtime and see data/logs/app.jsonl.",
            error.InvalidArgument => "Start without arguments.",
            error.UnsupportedSchema => "Use an empty database or a database created by this Workbench release. Existing tables were not replaced.",
            error.MissingMysqlPassword => "Set the MySQL password environment variable named in data/application.zon.",
            error.AdminAccountUnavailable => "Set admin_email to an existing enabled account, or remove it from data/application.zon and create the account on desktop first.",
            error.InvalidDataDirectory => "Use a fully qualified PORTICO_TEST_DATA_DIR in acceptance builds.",
            else => "Check data/application.zon, directory permissions and data/logs/app.jsonl.",
        };
        var buffer: [512]u8 = undefined;
        const message = std.fmt.bufPrint(&buffer, "{s}: {s}", .{ @errorName(err), hint }) catch unreachable;
        if (acceptance) std.debug.print("{s}\n", .{message}) else {
            var wide: [513]u16 = undefined;
            const len = std.unicode.utf8ToUtf16Le(&wide, message) catch unreachable;
            wide[len] = 0;
            _ = MessageBoxW(null, wide[0..len :0], std.unicode.utf8ToUtf16LeStringLiteral("Personal Workbench"), 0x10);
        }
        return 1;
    };
    return 0;
}

fn run(init: std.process.Init) !void {
    const arena = init.arena.allocator();
    const args = try init.minimal.args.toSlice(arena);
    const serve_only = acceptance and args.len == 2 and std.mem.eql(u8, args[1], "--serve-only");
    if (args.len != 1 and !serve_only) return error.InvalidArgument;
    const app_id = if (acceptance) "com.ouraihub.workbench.desktop.acceptance" else "com.ouraihub.workbench.desktop";
    var instance = try desktop.SingleInstance.acquire(init.gpa, app_id);
    defer instance.deinit();
    if (!instance.isOwner()) {
        if (serve_only) {
            std.debug.print("AlreadyRunning: Close the running test instance.\n", .{});
            return error.AlreadyRunning;
        }
        instance.send(.activate) catch {
            _ = instance.activateExisting();
        };
        return;
    }

    const data_override = if (acceptance) init.environ_map.get("PORTICO_TEST_DATA_DIR") else null;
    const port_override = if (acceptance) init.environ_map.get("PORTICO_TEST_PORT") else null;
    if (acceptance and data_override == null) return error.InvalidDataDirectory;
    const port = if (port_override) |value| try parsePort(value) else config.default_port;
    const data_path = try config.dataDir(init, data_override);
    const data = try std.Io.Dir.cwd().createDirPathOpen(init.io, data_path, .{});
    defer data.close(init.io);
    const logs = try data.createDirPathOpen(init.io, "logs", .{});
    defer logs.close(init.io);
    var backup: [32]u8 = undefined;
    const FileSink = portico.log.RotatingFileSink;
    var sink = try FileSink.init(init.io, logs, "app.jsonl", &backup, FileSink.default_max_bytes);
    defer sink.deinit();
    const logger = portico.log.Logger.init(init.io, .info).withSink(sink.sink())
        .withTrace(portico.log.TraceId.random(init.io));
    var stage: StartupStage = .config;
    runConfigured(init, data, data_path, port, app_id, &instance, logger, &sink, serve_only, &stage) catch |err| {
        logger.err("workbench.startup.failed", .{ .stage = stage, .reason = portico.log.Safe{ .text = @errorName(err) } });
        return err;
    };
}

const StartupStage = enum { config, application, listener, webview_setup, webview_run };

fn runConfigured(init: std.process.Init, data: std.Io.Dir, data_path: []const u8, port: u16, app_id: []const u8, instance: *desktop.SingleInstance, logger: portico.log.Logger, sink: *portico.log.RotatingFileSink, serve_only: bool, stage: *StartupStage) !void {
    logger.info("workbench.startup.begin", .{ .port = port, .serve_only = serve_only });
    const settings = try config.load(init, data, data_path);
    logger.info("workbench.database.selected", .{ .backend = std.meta.activeTag(settings.database.source) });

    stage.* = .application;
    const level = log_panel.Viewer.savedLevel(init.io, sink.dir, settings.log_level) catch |err| blk: {
        logger.warn("workbench.logs.preference_unavailable", .{ .reason = portico.log.Safe{ .text = @errorName(err) } });
        break :blk settings.log_level;
    };
    var level_control = portico.log.LevelControl.init(level);
    const app_logger = logger.withTrace(.{}).withLevelControl(&level_control);
    var app = try App.initWithLogger(init, .{ .host = "127.0.0.1", .port = port, .body_limit = 8 * 1024 * 1024 }, settings, app_logger);
    defer app.deinit();
    var viewer: log_panel.Viewer = .{
        .sink = sink,
        .control = &level_control,
        .directory = try std.fs.path.join(init.arena.allocator(), &.{ data_path, "logs" }),
    };
    const bound = app.port();
    var origin_buffer: ["http://127.0.0.1:65535".len]u8 = undefined;
    const active_origin = try std.fmt.bufPrint(&origin_buffer, "http://127.0.0.1:{d}", .{bound});
    var tunnel: tunnel_mod.Tunnel = .{
        .io = init.io,
        .port = bound,
        .plugin = try std.fs.path.join(init.arena.allocator(), &.{ data_path, "plugins", "cloudflared.exe" }),
        .system_root = init.environ_map.get("SystemRoot"),
        .logger = logger.withLevelControl(&level_control),
    };
    defer tunnel.stop();
    const sessions = app.container().get(session.Session);
    sessions.config.local_origin = active_origin;
    sessions.tunnel = &tunnel;
    sessions.logs = &viewer;
    try init.io.randomSecure(&sessions.desktop_proof);
    defer std.crypto.secureZero(u8, &sessions.desktop_proof);
    app.container().get(panel.Panel).port = bound;
    var guard: Guard = .{ .native = try desktop.security.Guard.init(init.io, bound), .local_origin = active_origin, .lan_origin = settings.session.lan_origin, .tunnel = &tunnel };
    defer {
        app.stop();
        std.crypto.secureZero(u8, &guard.native.token);
    }
    try app.setRequestGuard(.{ .context = &guard, .check = Guard.check });
    stage.* = .listener;
    if (serve_only) {
        std.debug.print("listening_port={d}\n", .{bound});
        return app.run();
    }

    try app.start();
    stage.* = .webview_setup;
    var runtime: desktop.Runtime = undefined;
    try runtime.init(init, .{
        .app_id = app_id,
        .title = "Personal Workbench",
        .frontend = .{ .entry = panel.entry, .documents = &.{
            std.unicode.utf8ToUtf16LeStringLiteral("/login"),
            std.unicode.utf8ToUtf16LeStringLiteral("/register"),
            std.unicode.utf8ToUtf16LeStringLiteral(panel.entry),
        } },
        .http_operations = desktop.httpOperations(&.{ panel.operation, "register_account", @import("controller/account.zig").proof_operation }),
    });
    defer runtime.deinit();
    try runtime.acceptInstanceRequests(instance, instanceRequest);
    if (acceptance) std.debug.print("listening_port={d}\nruntime={s}\n", .{ bound, runtime.runtimeVersion() });
    stage.* = .webview_run;
    const started = std.Io.Clock.Timestamp.now(init.io, .awake);
    logger.info("workbench.webview.starting", .{ .runtime = portico.log.Safe{ .text = runtime.runtimeVersion() } });
    try runtime.run(bound, &guard.native.token, 0);
    logger.info("workbench.webview.closed", .{
        .elapsed_ms = started.durationTo(std.Io.Clock.Timestamp.now(init.io, .awake)).raw.toMilliseconds(),
    });
}

fn parsePort(value: []const u8) !u16 {
    for (value) |c| if (!std.ascii.isDigit(c)) return error.InvalidArgument;
    return std.fmt.parseInt(u16, value, 10) catch return error.InvalidArgument;
}

fn instanceRequest(runtime: *desktop.Runtime, request: desktop.InstanceRequest) void {
    switch (request) {
        .activate => {
            _ = runtime.activate() catch return;
        },
        else => {},
    }
}

extern "user32" fn MessageBoxW(?*anyopaque, [*:0]const u16, [*:0]const u16, u32) callconv(.winapi) c_int;
