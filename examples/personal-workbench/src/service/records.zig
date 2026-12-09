const Session = @import("session.zig").Session;
const dao = @import("../dao/records.zig");
const db = @import("../dao/db.zig");
const std = @import("std");
const input = @import("input.zig");
const Arena = std.mem.Allocator;
const Object = std.json.ObjectMap;

pub const Appointment = dao.Appointment;
pub const Settings = dao.Settings;
pub const listAppointments = dao.listAppointments;
pub const listEntries = dao.listEntries;
pub const listMessages = dao.listMessages;
pub const getAttachment = dao.getAttachment;
pub const getSettings = dao.getSettings;

const kinds = [_][]const u8{ "files", "reviews", "notes", "people" };
pub fn validKind(kind: []const u8) bool {
    for (kinds) |known| if (std.mem.eql(u8, known, kind)) return true;
    return false;
}

fn applyAppointment(value: *Appointment, fields: Object) !void {
    if (fields.get("title")) |v| value.title = try input.text(v, 200, true);
    if (fields.get("date")) |v| value.date = (try input.nullableDate(v)) orelse return error.BadRequest;
    if (fields.get("time")) |v| value.time = (try input.nullableTime(v)) orelse return error.BadRequest;
    if (fields.get("endTime")) |v| value.endTime = try input.nullableTime(v);
    if (fields.get("location")) |v| value.location = try optionalText(v, 200);
    if (fields.get("scope")) |v| value.scope = try input.choice(v, &.{ "mine", "team", "shared" });
    if (value.title.len == 0 or value.date.len == 0 or value.time.len == 0) return error.BadRequest;
    if (value.endTime) |end| if (std.mem.order(u8, end, value.time) != .gt) return error.BadRequest;
}

fn newAppointment(s: *Session, arena: Arena, fields: Object) !Appointment {
    var value: Appointment = .{ .id = try s.id(arena), .date = "", .time = "", .title = "" };
    try applyAppointment(&value, fields);
    return value;
}

pub fn addAppointment(s: *Session, arena: Arena, user: []const u8, body: std.json.Value) !Appointment {
    const value = try newAppointment(s, arena, try input.object(body));
    const conn = s.db.lock();
    defer s.db.unlock();
    try dao.createAppointment(conn, user, value);
    return value;
}

pub fn patchAppointment(s: *Session, arena: Arena, user: []const u8, id: []const u8, body: std.json.Value) !Appointment {
    const fields = try input.object(body);
    const conn = s.db.lock();
    defer s.db.unlock();
    var value = (try dao.getAppointment(conn, arena, user, id)) orelse return error.NotFound;
    try applyAppointment(&value, fields);
    _ = try dao.updateAppointment(conn, user, id, value);
    return value;
}

pub fn deleteAppointment(s: *Session, user: []const u8, id: []const u8) !void {
    const conn = s.db.lock();
    defer s.db.unlock();
    if (!try dao.deleteAppointment(conn, user, id)) return error.NotFound;
}

fn optionalText(value: std.json.Value, max: usize) !?[]const u8 {
    return if (value == .null) null else try input.text(value, max, false);
}

fn applyEntry(value: *dao.Entry, fields: Object) !void {
    if (fields.get("title")) |v| value.title = try input.text(v, 200, true);
    if (fields.get("detail")) |v| value.detail = try input.clearableText(v, 4000);
    if (fields.get("date")) |v| value.date = try input.nullableDate(v);
    if (fields.get("category")) |v| value.category = try optionalText(v, 100);
    if (fields.get("completed")) |v| value.completed = try input.boolean(v);
    if (fields.get("shared")) |v| value.shared = try input.boolean(v);
}

fn newEntry(s: *Session, arena: Arena, kind: []const u8, fields: Object) !dao.Entry {
    var value: dao.Entry = .{ .id = try s.id(arena), .kind = kind, .title = "", .detail = "", .date = null, .category = null, .completed = false, .shared = false, .fileName = null, .hasAttachment = false };
    try applyEntry(&value, fields);
    if (value.title.len == 0) return error.BadRequest;
    return value;
}

fn decodeAttachment(arena: Arena, encoded: []const u8) ![]const u8 {
    const decoder = std.base64.standard.Decoder;
    const limit = 512 * 1024;
    if (encoded.len > std.base64.standard.Encoder.calcSize(limit)) return error.PayloadTooLarge;
    const size = try decoder.calcSizeForSlice(encoded);
    if (size > limit) return error.PayloadTooLarge;
    const bytes = try arena.alloc(u8, size);
    try decoder.decode(bytes, encoded);
    return bytes;
}

fn attachmentUpdate(value: *dao.Entry, fields: Object, data: ?[]const u8) !void {
    if (data != null and !std.mem.eql(u8, value.kind, "files")) return error.BadRequest;
    value.fileName = if (data != null) try input.requiredText(fields, "fileName", 255) else null;
    value.hasAttachment = data != null;
}

pub fn addEntry(s: *Session, arena: Arena, user: []const u8, body: std.json.Value) !dao.Entry {
    const fields = try input.object(body);
    const kind = try input.choice(fields.get("kind") orelse return error.BadRequest, &kinds);
    var value = try newEntry(s, arena, kind, fields);
    const data = if (fields.get("attachmentBase64")) |v| try readAttachment(arena, v) else null;
    try attachmentUpdate(&value, fields, data);
    const conn = s.db.lock();
    defer s.db.unlock();
    try dao.createEntry(conn, user, value, data);
    return value;
}

fn readAttachment(arena: Arena, value: std.json.Value) !?[]const u8 {
    return switch (value) {
        .null => null,
        .string => try decodeAttachment(arena, value.string),
        else => error.BadRequest,
    };
}

pub fn patchEntry(s: *Session, arena: Arena, user: []const u8, id: []const u8, body: std.json.Value) !dao.Entry {
    const fields = try input.object(body);
    const replacement = fields.get("attachmentBase64");
    const data = if (replacement) |v| try readAttachment(arena, v) else null;
    const conn = s.db.lock();
    defer s.db.unlock();
    var value = (try dao.getEntry(conn, arena, user, id)) orelse return error.NotFound;
    if (fields.get("kind")) |kind| _ = try input.choice(kind, &.{value.kind});
    try applyEntry(&value, fields);
    if (replacement != null) try attachmentUpdate(&value, fields, data);
    _ = try dao.updateEntry(conn, user, id, value, data, replacement != null);
    return value;
}

pub fn deleteEntry(s: *Session, user: []const u8, id: []const u8) !void {
    const conn = s.db.lock();
    defer s.db.unlock();
    if (!try dao.deleteEntry(conn, user, id)) return error.NotFound;
}

pub fn addMessage(s: *Session, arena: Arena, user: []const u8, raw: []const u8) !dao.Message {
    const text = try input.text(.{ .string = raw }, 2000, true);
    const value: dao.Message = .{ .id = try s.id(arena), .author = (try s.user(arena, user)).name, .text = text, .at = try s.utcTimestamp(arena), .liked = false };
    const conn = s.db.lock();
    defer s.db.unlock();
    try dao.createMessage(conn, user, value);
    return value;
}

pub fn setLike(s: *Session, arena: Arena, user: []const u8, id: []const u8, liked: bool) !dao.Message {
    const conn = s.db.lock();
    defer s.db.unlock();
    if (!try dao.likeMessage(conn, user, id, liked)) return error.NotFound;
    return (try dao.getMessage(conn, arena, user, id)) orelse return error.NotFound;
}

pub fn saveSettings(s: *Session, user: []const u8, value: Settings) !Settings {
    _ = try input.text(.{ .string = value.name }, 80, false);
    const conn = s.db.lock();
    defer s.db.unlock();
    try dao.putSettings(conn, user, value);
    return value;
}

pub fn importRecords(conn: db.Conn, arena: Arena, user: []const u8, s: *Session, fields: Object) !void {
    for (try input.array(fields.get("schedule") orelse return error.BadRequest)) |item| {
        try dao.createAppointment(conn, user, try newAppointment(s, arena, try input.object(item)));
    }
    for (kinds) |kind| {
        for (try input.array(fields.get(kind) orelse return error.BadRequest)) |item| {
            const row = try input.object(item);
            var value = try newEntry(s, arena, kind, row);
            var bytes: ?[]const u8 = null;
            if (row.get("fileData")) |v| if (v != .null) {
                if (v != .string or !std.mem.startsWith(u8, v.string, "data:")) return error.BadRequest;
                const comma = std.mem.indexOfScalar(u8, v.string, ',') orelse return error.BadRequest;
                if (!std.mem.endsWith(u8, v.string[0..comma], ";base64")) return error.BadRequest;
                bytes = try decodeAttachment(arena, v.string[comma + 1 ..]);
            };
            try attachmentUpdate(&value, row, bytes);
            try dao.createEntry(conn, user, value, bytes);
        }
    }
    if (fields.get("messages")) |items| for (try input.array(items)) |item| {
        const row = try input.object(item);
        try dao.createMessage(conn, user, .{
            .id = try s.id(arena),
            .author = try input.requiredText(row, "author", 160),
            .text = try input.requiredText(row, "text", 2000),
            .at = try input.requiredText(row, "at", 64),
            .liked = if (row.get("liked")) |v| try input.boolean(v) else false,
        });
    };
    var settings = try dao.getSettings(conn, arena, user);
    if (fields.get("name")) |v| settings.name = try input.text(v, 80, false);
    if (fields.get("compact")) |v| settings.compact = try input.boolean(v);
    if (fields.get("startInCalendar")) |v| settings.startInCalendar = try input.boolean(v);
    if (fields.get("notifications")) |v| {
        const row = try input.object(v);
        if (row.get("tasks")) |n| settings.notifications.tasks = try input.boolean(n);
        if (row.get("messages")) |n| settings.notifications.messages = try input.boolean(n);
        if (row.get("email")) |n| settings.notifications.email = try input.boolean(n);
    }
    try dao.putSettings(conn, user, settings);
}
