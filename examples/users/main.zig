//! 加载配置、接入日志并启动服务。应用装配见 application.zig。
//!
//!   zig build run-users                        # 读 resources/application.zon
//!   zig build run-users -- --server.port=9000  # 命令行覆盖
//!   APP_PROFILE=dev zig build run-users        # 叠加 resources/application-dev.zon
const std = @import("std");
const portico = @import("portico");
const users = @import("users_application");

pub fn main(init: std.process.Init) !void {
    const arena = init.arena.allocator();

    var diag: portico.config.Diag = .{};
    const cfg = users.App.loadConfig(init, .{
        .dir = "resources",
        .args = try portico.config.processArgs(init.minimal.args, arena),
    }, &diag) catch |err| {
        std.debug.print("config error: {s} ({s})\n", .{ diag.message, @errorName(err) });
        std.process.exit(2);
    };

    var app = try users.App.initWith(init, users.serverOptions(cfg), cfg);
    defer app.deinit();

    var stderr_buf: [4096]u8 = undefined;
    var stderr_writer = std.Io.File.stderr().writer(init.io, &stderr_buf);
    var sink = portico.log.WriterSink.init(init.io, &stderr_writer.interface);
    app.withLogSink(sink.sink());

    try app.run();
}
