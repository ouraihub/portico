const std = @import("std");
const db = @import("../dao/db.zig");
const session = @import("session.zig");
const tasks = @import("tasks.zig");
const records = @import("records.zig");
const dao = @import("../dao/records.zig");
const input = @import("input.zig");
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
    const conn = s.db.lock();
    defer s.db.unlock();
    return snapshot(s, conn, arena, user);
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

pub fn importData(s: *session.Session, arena: Allocator, user: []const u8, data: std.json.Value) !Snapshot {
    const fields = try input.object(data);
    const projects = try legacyArray(fields, "projects");
    const old_tasks = try legacyArray(fields, "tasks");
    for ([_][]const u8{ "schedule", "files", "reviews", "notes", "people" }) |key| _ = try legacyArray(fields, key);
    if (fields.contains("messages")) _ = try legacyArray(fields, "messages");
    const serialized = try std.json.Stringify.valueAlloc(arena, data, .{});
    const digest = session.hashText(serialized);
    const conn = s.db.lock();
    defer s.db.unlock();
    try conn.exec("BEGIN IMMEDIATE");
    errdefer conn.exec("ROLLBACK") catch {};
    {
        const stmt = try conn.prepare("INSERT INTO imports(user_id,digest) VALUES(?1,?2) ON CONFLICT DO NOTHING");
        defer stmt.deinit();
        try stmt.bind(1, user);
        try stmt.bind(2, &digest);
        _ = try stmt.step();
    }
    if (conn.changes() != 0) {
        try tasks.importTasks(conn, arena, user, s, projects, old_tasks);
        try records.importRecords(conn, arena, user, s, fields);
    }
    const result = try snapshot(s, conn, arena, user);
    try conn.exec("COMMIT");
    return result;
}

fn legacyArray(fields: std.json.ObjectMap, key: []const u8) ![]const std.json.Value {
    const values = try input.array(fields.get(key) orelse return error.BadRequest);
    if (values.len > 2000) return error.PayloadTooLarge;
    return values;
}
