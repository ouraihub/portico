const std = @import("std");
const sql = @import("sql");
pub const Conn = *sql.DataSource.Tx;
pub const Blob = sql.Blob;
const A = std.mem.Allocator;

pub const Appointment = struct { id: []const u8, date: []const u8, time: []const u8, title: []const u8, endTime: ?[]const u8 = null, location: ?[]const u8 = null, scope: []const u8 = "mine", participants: []const []const u8 = &.{} };
pub const Entry = struct { id: []const u8, kind: []const u8, title: []const u8, detail: []const u8, date: ?[]const u8, category: ?[]const u8, completed: bool, shared: bool, fileName: ?[]const u8, hasAttachment: bool };
pub const Message = struct { id: []const u8, author: []const u8, text: []const u8, at: []const u8, liked: bool };
pub const Notifications = struct { tasks: bool, messages: bool, email: bool };
pub const Settings = struct { name: []const u8, compact: bool, notifications: Notifications, startInCalendar: bool };
const ApptRow = struct { id: []const u8, date: []const u8, time: []const u8, title: []const u8, end_time: ?[]const u8, location: ?[]const u8, scope: []const u8, names: ?[]const u8 };
const EntryRow = struct { id: []const u8, kind: []const u8, title: []const u8, detail: []const u8, date: ?[]const u8, category: ?[]const u8, completed: i64, shared: i64, file_name: ?[]const u8, has_attachment: i64 };
const MsgRow = struct { id: []const u8, author: []const u8, text: []const u8, at: []const u8, liked: i64 };
fn ap(r: ApptRow, a: A) !Appointment {
    const names = if (r.names) |json| try std.json.parseFromSliceLeaky([]const []const u8, a, json, .{}) else &.{};
    return .{ .id = r.id, .date = r.date, .time = r.time, .title = r.title, .endTime = r.end_time, .location = r.location, .scope = r.scope, .participants = names };
}
fn en(r: EntryRow) Entry {
    return .{ .id = r.id, .kind = r.kind, .title = r.title, .detail = r.detail, .date = r.date, .category = r.category, .completed = r.completed != 0, .shared = r.shared != 0, .fileName = r.file_name, .hasAttachment = r.has_attachment != 0 };
}
fn msg(r: MsgRow) Message {
    return .{ .id = r.id, .author = r.author, .text = r.text, .at = r.at, .liked = r.liked != 0 };
}
const aq = "SELECT appointments.id,date,time,title,end_time,location,scope,names FROM appointments LEFT JOIN appointment_participants ON appointment_participants.appointment_id=appointments.id WHERE user_id=?";
pub fn listAppointments(c: Conn, a: A, u: []const u8) ![]Appointment {
    const r = try c.query(ApptRow, aq ++ " ORDER BY date,time,id", .{u}, a);
    var o = try a.alloc(Appointment, r.len);
    for (r, 0..) |x, i| o[i] = try ap(x, a);
    return o;
}
pub fn getAppointment(c: Conn, a: A, u: []const u8, id: []const u8) !?Appointment {
    const r = try c.queryOne(ApptRow, aq ++ " AND id=?", .{ u, id }, a);
    return if (r) |x| try ap(x, a) else null;
}
pub fn createAppointment(c: Conn, u: []const u8, v: Appointment) !void {
    _ = try c.exec("INSERT INTO appointments(user_id,id,date,time,end_time,title,location,scope) VALUES(?,?,?,?,?,?,?,?)", .{ u, v.id, v.date, v.time, v.endTime, v.title, v.location, v.scope });
}
pub fn updateAppointment(c: Conn, u: []const u8, id: []const u8, v: Appointment) !bool {
    return (try c.exec("UPDATE appointments SET date=?,time=?,end_time=?,title=?,location=?,scope=? WHERE user_id=? AND id=?", .{ v.date, v.time, v.endTime, v.title, v.location, v.scope, u, id })).affected_rows > 0;
}
pub fn saveParticipants(c: Conn, a: A, value: Appointment) !void {
    _ = try c.exec("DELETE FROM appointment_participants WHERE appointment_id=?", .{value.id});
    if (value.participants.len != 0) {
        const names = try std.json.Stringify.valueAlloc(a, value.participants, .{});
        _ = try c.exec("INSERT INTO appointment_participants(appointment_id,names) VALUES(?,?)", .{ value.id, names });
    }
}
pub fn deleteAppointment(c: Conn, u: []const u8, id: []const u8) !bool {
    return (try c.exec("DELETE FROM appointments WHERE user_id=? AND id=?", .{ u, id })).affected_rows > 0;
}
const eq = "SELECT id,kind,title,detail,date,category,completed,shared,file_name,(attachment IS NOT NULL) AS has_attachment FROM entries WHERE user_id=?";
pub fn listEntries(c: Conn, a: A, u: []const u8, k: []const u8) ![]Entry {
    const r = try c.query(EntryRow, eq ++ " AND kind=? ORDER BY date DESC,id", .{ u, k }, a);
    var o = try a.alloc(Entry, r.len);
    for (r, 0..) |x, i| o[i] = en(x);
    return o;
}
pub fn getEntry(c: Conn, a: A, u: []const u8, id: []const u8) !?Entry {
    const r = try c.queryOne(EntryRow, eq ++ " AND id=?", .{ u, id }, a);
    return if (r) |x| en(x) else null;
}
fn b(v: ?[]const u8) ?Blob {
    return if (v) |x| .{ .bytes = x } else null;
}
pub fn createEntry(c: Conn, u: []const u8, v: Entry, data: ?[]const u8) !void {
    _ = try c.exec("INSERT INTO entries(user_id,id,title,detail,date,category,completed,shared,kind,file_name,attachment) VALUES(?,?,?,?,?,?,?,?,?,?,?)", .{ u, v.id, v.title, v.detail, v.date, v.category, v.completed, v.shared, v.kind, v.fileName, b(data) });
}
pub fn updateEntry(c: Conn, u: []const u8, id: []const u8, v: Entry, data: ?[]const u8, replace: bool) !bool {
    const r = if (replace) try c.exec("UPDATE entries SET title=?,detail=?,date=?,category=?,completed=?,shared=?,file_name=?,attachment=? WHERE user_id=? AND id=?", .{ v.title, v.detail, v.date, v.category, v.completed, v.shared, v.fileName, b(data), u, id }) else try c.exec("UPDATE entries SET title=?,detail=?,date=?,category=?,completed=?,shared=? WHERE user_id=? AND id=?", .{ v.title, v.detail, v.date, v.category, v.completed, v.shared, u, id });
    return r.affected_rows > 0;
}
pub fn deleteEntry(c: Conn, u: []const u8, id: []const u8) !bool {
    return (try c.exec("DELETE FROM entries WHERE user_id=? AND id=?", .{ u, id })).affected_rows > 0;
}
const Att = struct { name: []const u8, data: Blob };
pub fn getAttachment(c: Conn, a: A, u: []const u8, id: []const u8) !?struct { name: []const u8, data: []const u8 } {
    const r = try c.queryOne(Att, "SELECT file_name AS name,attachment AS data FROM entries WHERE user_id=? AND id=? AND attachment IS NOT NULL", .{ u, id }, a);
    return if (r) |x| .{ .name = x.name, .data = x.data.bytes } else null;
}
const mq = "SELECT id,author,text,at,liked FROM messages WHERE user_id=?";
pub fn listMessages(c: Conn, a: A, u: []const u8) ![]Message {
    const r = try c.query(MsgRow, mq ++ " ORDER BY at,id", .{u}, a);
    var o = try a.alloc(Message, r.len);
    for (r, 0..) |x, i| o[i] = msg(x);
    return o;
}
pub fn getMessage(c: Conn, a: A, u: []const u8, id: []const u8) !?Message {
    const r = try c.queryOne(MsgRow, mq ++ " AND id=?", .{ u, id }, a);
    return if (r) |x| msg(x) else null;
}
pub fn createMessage(c: Conn, u: []const u8, v: Message) !void {
    _ = try c.exec("INSERT INTO messages(user_id,id,author,text,at,liked) VALUES(?,?,?,?,?,?)", .{ u, v.id, v.author, v.text, v.at, v.liked });
}
pub fn likeMessage(c: Conn, u: []const u8, id: []const u8, liked: bool) !void {
    _ = try c.exec("UPDATE messages SET liked=? WHERE user_id=? AND id=?", .{ liked, u, id });
}
const SetRow = struct { name: []const u8, compact: i64, notify_tasks: i64, notify_messages: i64, notify_email: i64, start_in_calendar: i64 };
pub fn getSettings(c: Conn, a: A, u: []const u8) !Settings {
    const r = try c.queryOne(SetRow, "SELECT name,compact,notify_tasks,notify_messages,notify_email,start_in_calendar FROM settings WHERE user_id=?", .{u}, a);
    if (r) |x| return .{ .name = x.name, .compact = x.compact != 0, .notifications = .{ .tasks = x.notify_tasks != 0, .messages = x.notify_messages != 0, .email = x.notify_email != 0 }, .startInCalendar = x.start_in_calendar != 0 };
    return .{ .name = "", .compact = false, .notifications = .{ .tasks = true, .messages = true, .email = false }, .startInCalendar = false };
}
pub fn putSettings(c: Conn, u: []const u8, v: Settings) !void {
    _ = try c.exec("UPDATE settings SET name=?,compact=?,notify_tasks=?,notify_messages=?,notify_email=?,start_in_calendar=? WHERE user_id=?", .{ v.name, v.compact, v.notifications.tasks, v.notifications.messages, v.notifications.email, v.startInCalendar, u });
}
pub fn insertSettings(c: Conn, u: []const u8, v: Settings) !void {
    _ = try c.exec("INSERT INTO settings(user_id,name,compact,notify_tasks,notify_messages,notify_email,start_in_calendar) VALUES(?,?,?,?,?,?,?)", .{ u, v.name, v.compact, v.notifications.tasks, v.notifications.messages, v.notifications.email, v.startInCalendar });
}
