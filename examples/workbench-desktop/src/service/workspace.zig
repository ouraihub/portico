const std = @import("std");
const db = @import("../dao/db.zig");
const session = @import("session.zig");
const tasks = @import("tasks.zig");
const records = @import("records.zig");
const dao = @import("../dao/records.zig");
const Allocator = std.mem.Allocator;

pub const Snapshot = struct {
    today: []const u8,
    utcOffsetMinutes: i16,
    serverTime: i64,
    workspace: struct {
        tasks: []tasks.Task,
        projects: []tasks.Project,
        schedule: []dao.Appointment,
        files: []dao.Entry,
        reviews: []dao.Entry,
        notes: []dao.Entry,
        people: []dao.Entry,
        messages: []dao.Message,
        name: []const u8,
        compact: bool,
        notifications: dao.Notifications,
        startInCalendar: bool,
    },
};

pub fn get(s: *session.Session, arena: Allocator, user: []const u8) !Snapshot {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    return snapshot(s, &tx, arena, user);
}

fn snapshot(s: *session.Session, conn: db.Conn, arena: Allocator, user: []const u8) !Snapshot {
    const settings = try records.getSettings(conn, arena, user);
    return .{
        .today = try s.today(arena),
        .utcOffsetMinutes = s.config.utc_offset_minutes,
        .serverTime = s.now(),
        .workspace = .{
            .tasks = try tasks.readTasks(s, conn, arena, user),
            .projects = try tasks.listProjects(conn, arena, user),
            .schedule = try records.listAppointments(conn, arena, user),
            .files = try records.listEntries(conn, arena, user, "files"),
            .reviews = try records.listEntries(conn, arena, user, "reviews"),
            .notes = try records.listEntries(conn, arena, user, "notes"),
            .people = try records.listEntries(conn, arena, user, "people"),
            .messages = try records.listMessages(conn, arena, user),
            .name = settings.name,
            .compact = settings.compact,
            .notifications = settings.notifications,
            .startInCalendar = settings.startInCalendar,
        },
    };
}
