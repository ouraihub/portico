const std = @import("std");
const portico = @import("portico");

const db = @import("dao/db.zig");
const session = @import("service/session.zig");
const config = @import("config.zig");
const Spec = portico.Spec{
    .config = config.Config,
    .beans = &.{ db.Db, session.Session },
    .middleware = &.{portico.mw.TraceId},
};
const App = portico.App(Spec, portico.collectRoutes(Spec, &.{
    @import("controller/page.zig").Pages,
    @import("controller/account.zig").Account,
    @import("controller/workspace.zig").Workspace,
    @import("controller/tasks.zig").Tasks,
    @import("controller/tasks.zig").Projects,
    @import("controller/records.zig").Appointments,
    @import("controller/records.zig").Entries,
    @import("controller/records.zig").Messages,
    @import("controller/records.zig").Settings,
}));

pub fn main(init: std.process.Init) !void {
    const settings = try config.load(init);
    var app = try App.initWith(init, .{ .port = settings.port, .body_limit = 8 * 1024 * 1024 }, settings);
    defer app.deinit();
    try app.run();
}
