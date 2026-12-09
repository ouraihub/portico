const std = @import("std");
const Conn = @import("db.zig").Conn;
const Stmt = @import("db.zig").Stmt;
const Arena = std.mem.Allocator;

pub const Appointment = struct {
    id: []const u8,
    date: []const u8,
    time: []const u8,
    title: []const u8,
    endTime: ?[]const u8 = null,
    location: ?[]const u8 = null,
    scope: []const u8 = "mine",
};
pub const Entry = struct {
    id: []const u8,
    kind: []const u8,
    title: []const u8,
    detail: []const u8,
    date: ?[]const u8,
    category: ?[]const u8,
    completed: bool,
    shared: bool,
    fileName: ?[]const u8,
    hasAttachment: bool,
};
pub const Message = struct { id: []const u8, author: []const u8, text: []const u8, at: []const u8, liked: bool };
pub const Settings = struct { name: []const u8, compact: bool, notifications: Notifications, startInCalendar: bool };
pub const Notifications = struct { tasks: bool, messages: bool, email: bool };

fn text(q: Stmt, a: Arena, n: c_int) ![]const u8 {
    return a.dupe(u8, q.text(n) orelse return error.Database);
}
fn nullable(q: Stmt, a: Arena, n: c_int) !?[]const u8 {
    return if (q.text(n)) |v| try a.dupe(u8, v) else null;
}
fn bind(q: Stmt, values: anytype) !void {
    inline for (values, 1..) |value, n| try q.bind(n, value);
}
fn list(conn: Conn, a: Arena, comptime readRow: anytype, sql: [:0]const u8, values: anytype) ![]@typeInfo(@typeInfo(@TypeOf(readRow)).@"fn".return_type.?).error_union.payload {
    const Row = @typeInfo(@typeInfo(@TypeOf(readRow)).@"fn".return_type.?).error_union.payload;
    const q = try conn.prepare(sql);
    defer q.deinit();
    try bind(q, values);
    var out: std.ArrayList(Row) = .empty;
    while (try q.step()) try out.append(a, try readRow(q, a));
    return out.items;
}
fn one(conn: Conn, a: Arena, comptime Row: type, comptime readRow: anytype, sql: [:0]const u8, user: []const u8, id: []const u8) !?Row {
    const q = try conn.prepare(sql);
    defer q.deinit();
    try bind(q, .{ user, id });
    return if (try q.step()) try readRow(q, a) else null;
}
fn exec(conn: Conn, sql: [:0]const u8, values: anytype) !bool {
    const q = try conn.prepare(sql);
    defer q.deinit();
    try bind(q, values);
    _ = try q.step();
    return conn.changes() != 0;
}
const appointment_columns = "SELECT id,date,time,title,end_time,location,scope FROM appointments WHERE user_id=?1";
fn readAppointment(q: Stmt, a: Arena) !Appointment {
    return .{ .id = try text(q, a, 0), .date = try text(q, a, 1), .time = try text(q, a, 2), .title = try text(q, a, 3), .endTime = try nullable(q, a, 4), .location = try nullable(q, a, 5), .scope = try text(q, a, 6) };
}
pub fn listAppointments(conn: Conn, a: Arena, user: []const u8) ![]Appointment {
    return list(conn, a, readAppointment, appointment_columns ++ " ORDER BY date,time,id", .{user});
}
pub fn getAppointment(conn: Conn, a: Arena, user: []const u8, id: []const u8) !?Appointment {
    return one(conn, a, Appointment, readAppointment, appointment_columns ++ " AND id=?2", user, id);
}
pub fn createAppointment(conn: Conn, user: []const u8, v: Appointment) !void {
    _ = try exec(conn, "INSERT INTO appointments(user_id,id,date,time,end_time,title,location,scope) VALUES(?1,?2,?3,?4,?5,?6,?7,?8)", .{ user, v.id, v.date, v.time, v.endTime, v.title, v.location, v.scope });
}
pub fn updateAppointment(conn: Conn, user: []const u8, id: []const u8, v: Appointment) !bool {
    return exec(conn, "UPDATE appointments SET date=?3,time=?4,end_time=?5,title=?6,location=?7,scope=?8 WHERE user_id=?1 AND id=?2", .{ user, id, v.date, v.time, v.endTime, v.title, v.location, v.scope });
}
pub fn deleteAppointment(conn: Conn, user: []const u8, id: []const u8) !bool {
    return exec(conn, "DELETE FROM appointments WHERE user_id=?1 AND id=?2", .{ user, id });
}

const entry_columns = "SELECT id,kind,title,detail,date,category,completed,shared,file_name,attachment IS NOT NULL FROM entries WHERE user_id=?1";
fn readEntry(q: Stmt, a: Arena) !Entry {
    return .{ .id = try text(q, a, 0), .kind = try text(q, a, 1), .title = try text(q, a, 2), .detail = try text(q, a, 3), .date = try nullable(q, a, 4), .category = try nullable(q, a, 5), .completed = q.int(6) != 0, .shared = q.int(7) != 0, .fileName = try nullable(q, a, 8), .hasAttachment = q.int(9) != 0 };
}
pub fn listEntries(conn: Conn, a: Arena, user: []const u8, kind: []const u8) ![]Entry {
    return list(conn, a, readEntry, entry_columns ++ " AND kind=?2 ORDER BY date DESC,id", .{ user, kind });
}
pub fn getEntry(conn: Conn, a: Arena, user: []const u8, id: []const u8) !?Entry {
    return one(conn, a, Entry, readEntry, entry_columns ++ " AND id=?2", user, id);
}
fn bindAttachment(q: Stmt, n: c_int, bytes: ?[]const u8) !void {
    if (bytes) |data| try q.bindBlob(n, data) else try q.bind(n, null);
}
pub fn createEntry(conn: Conn, user: []const u8, v: Entry, bytes: ?[]const u8) !void {
    const q = try conn.prepare("INSERT INTO entries(user_id,id,title,detail,date,category,completed,shared,kind,file_name,attachment) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)");
    defer q.deinit();
    try bind(q, .{ user, v.id, v.title, v.detail, v.date, v.category, v.completed, v.shared, v.kind, v.fileName });
    try bindAttachment(q, 11, bytes);
    _ = try q.step();
}
pub fn updateEntry(conn: Conn, user: []const u8, id: []const u8, v: Entry, bytes: ?[]const u8, replace: bool) !bool {
    const update = "UPDATE entries SET title=?3,detail=?4,date=?5,category=?6,completed=?7,shared=?8";
    const filter = " WHERE user_id=?1 AND id=?2";
    const q = try conn.prepare(if (replace) update ++ ",file_name=?9,attachment=?10" ++ filter else update ++ filter);
    defer q.deinit();
    try bind(q, .{ user, id, v.title, v.detail, v.date, v.category, v.completed, v.shared });
    if (replace) {
        try q.bind(9, v.fileName);
        try bindAttachment(q, 10, bytes);
    }
    _ = try q.step();
    return conn.changes() != 0;
}
pub fn deleteEntry(conn: Conn, user: []const u8, id: []const u8) !bool {
    return exec(conn, "DELETE FROM entries WHERE user_id=?1 AND id=?2", .{ user, id });
}
pub fn getAttachment(conn: Conn, a: Arena, user: []const u8, id: []const u8) !?struct { name: []const u8, data: []const u8 } {
    const q = try conn.prepare("SELECT file_name,attachment FROM entries WHERE user_id=?1 AND id=?2 AND attachment IS NOT NULL");
    defer q.deinit();
    try bind(q, .{ user, id });
    if (!try q.step()) return null;
    return .{ .name = try text(q, a, 0), .data = try a.dupe(u8, q.blob(1) orelse return error.Database) };
}

const message_columns = "SELECT id,author,text,at,liked FROM messages WHERE user_id=?1";
fn readMessage(q: Stmt, a: Arena) !Message {
    return .{ .id = try text(q, a, 0), .author = try text(q, a, 1), .text = try text(q, a, 2), .at = try text(q, a, 3), .liked = q.int(4) != 0 };
}
pub fn listMessages(conn: Conn, a: Arena, user: []const u8) ![]Message {
    return list(conn, a, readMessage, message_columns ++ " ORDER BY at,id", .{user});
}
pub fn getMessage(conn: Conn, a: Arena, user: []const u8, id: []const u8) !?Message {
    return one(conn, a, Message, readMessage, message_columns ++ " AND id=?2", user, id);
}
pub fn createMessage(conn: Conn, user: []const u8, v: Message) !void {
    _ = try exec(conn, "INSERT INTO messages(user_id,id,author,text,at,liked) VALUES(?1,?2,?3,?4,?5,?6)", .{ user, v.id, v.author, v.text, v.at, v.liked });
}
pub fn likeMessage(conn: Conn, user: []const u8, id: []const u8, liked: bool) !bool {
    return exec(conn, "UPDATE messages SET liked=?3 WHERE user_id=?1 AND id=?2", .{ user, id, liked });
}

pub fn getSettings(conn: Conn, a: Arena, user: []const u8) !Settings {
    const q = try conn.prepare("SELECT name,compact,notify_tasks,notify_messages,notify_email,start_in_calendar FROM settings WHERE user_id=?1");
    defer q.deinit();
    try q.bind(1, user);
    if (!try q.step()) return .{ .name = "工作伙伴", .compact = false, .notifications = .{ .tasks = true, .messages = true, .email = false }, .startInCalendar = false };
    return .{ .name = try text(q, a, 0), .compact = q.int(1) != 0, .notifications = .{ .tasks = q.int(2) != 0, .messages = q.int(3) != 0, .email = q.int(4) != 0 }, .startInCalendar = q.int(5) != 0 };
}
pub fn putSettings(conn: Conn, user: []const u8, v: Settings) !void {
    _ = try exec(conn, "INSERT INTO settings(user_id,name,compact,notify_tasks,notify_messages,notify_email,start_in_calendar) VALUES(?1,?2,?3,?4,?5,?6,?7) " ++
        "ON CONFLICT(user_id) DO UPDATE SET name=excluded.name,compact=excluded.compact,notify_tasks=excluded.notify_tasks,notify_messages=excluded.notify_messages,notify_email=excluded.notify_email,start_in_calendar=excluded.start_in_calendar", .{ user, v.name, v.compact, v.notifications.tasks, v.notifications.messages, v.notifications.email, v.startInCalendar });
}
