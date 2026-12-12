const std = @import("std");
const portico = @import("portico");
const Session = @import("service/session.zig").Session;
const reply = @import("controller/reply.zig");
const panel = @import("online_panel.zig");
const Level = portico.log.Level;
const level_file = "log-level";
pub const route = "/api/desktop/logs";

pub const Viewer = struct {
    sink: *portico.log.RotatingFileSink,
    control: *portico.log.LevelControl,
    directory: []const u8,
    mutex: std.Io.Mutex = .init,

    pub fn savedLevel(io: std.Io, dir: std.Io.Dir, fallback: Level) !Level {
        var bytes: [16]u8 = undefined;
        const file = dir.openFile(io, level_file, .{}) catch |err| switch (err) {
            error.FileNotFound => return fallback,
            else => return err,
        };
        defer file.close(io);
        const len = try file.readPositionalAll(io, &bytes, 0);
        return std.meta.stringToEnum(Level, bytes[0..len]) orelse error.InvalidLogLevel;
    }

    fn setLevel(self: *Viewer, level: Level) !void {
        const io = self.sink.io;
        var file = try self.sink.dir.createFileAtomic(io, level_file, .{ .replace = true });
        defer file.deinit(io);
        try file.file.writeStreamingAll(io, @tagName(level));
        try file.replace(io);
        self.control.set(level);
    }
};

const Command = struct {
    action: enum { status, read, set_level, open_dir },
    level: ?Level = null,
};

pub const Controller = struct {
    pub const routes = .{portico.post(route, run)};

    fn run(s: *Session, a: portico.RequestArena, proof: Session.DesktopProof, cookie: Session.Cookie, body: portico.Json(Command)) portico.Error!reply.Reply {
        try s.requireDesktopAdmin(a.allocator, proof, cookie);
        const viewer = s.logs orelse return error.ServiceUnavailable;
        const cmd = body.value;
        switch (cmd.action) {
            .status => {},
            .read => {
                const buffer = try a.allocator.alloc(u8, 48 * 1024);
                const text = viewer.sink.readRecent(buffer) catch return error.ServiceUnavailable;
                return reply.json(a.allocator, .{ .level = viewer.control.get(), .text = text });
            },
            .set_level => {
                const level = cmd.level orelse return error.BadRequest;
                const io = viewer.sink.io;
                viewer.mutex.lock(io) catch return error.ServiceUnavailable;
                defer viewer.mutex.unlock(io);
                viewer.setLevel(level) catch return error.ServiceUnavailable;
            },
            .open_dir => try panel.openTarget(a.allocator, viewer.directory),
        }
        return reply.json(a.allocator, .{ .level = viewer.control.get() });
    }
};
