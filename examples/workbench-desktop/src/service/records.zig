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

fn applyAppointment(value: *Appointment, arena: Arena, fields: Object) !void {
    if (fields.get("title")) |v| value.title = try input.text(v, 200, true);
    if (fields.get("date")) |v| value.date = (try input.nullableDate(v)) orelse return error.BadRequest;
    if (fields.get("time")) |v| value.time = (try input.nullableTime(v)) orelse return error.BadRequest;
    if (fields.get("endTime")) |v| value.endTime = try input.nullableTime(v);
    if (fields.get("location")) |v| value.location = try optionalText(v, 200);
    if (fields.get("scope")) |v| value.scope = try input.choice(v, &.{ "mine", "team", "shared" });
    if (fields.get("participants")) |v| {
        const items = try input.array(v);
        if (items.len > 20) return error.BadRequest;
        const names = try arena.alloc([]const u8, items.len);
        for (items, 0..) |item, i| {
            names[i] = std.mem.trim(u8, try input.text(item, 200, true), " \t\r\n");
            for (names[0..i]) |prior| if (std.mem.eql(u8, names[i], prior)) return error.BadRequest;
        }
        value.participants = names;
    }
    if (value.title.len == 0 or value.date.len == 0 or value.time.len == 0) return error.BadRequest;
    if (value.endTime) |end| if (std.mem.order(u8, end, value.time) != .gt) return error.BadRequest;
}

fn newAppointment(s: *Session, arena: Arena, fields: Object) !Appointment {
    var value: Appointment = .{ .id = try s.id(arena), .date = "", .time = "", .title = "" };
    try applyAppointment(&value, arena, fields);
    return value;
}

pub fn addAppointment(s: *Session, arena: Arena, user: []const u8, body: std.json.Value) !Appointment {
    const value = try newAppointment(s, arena, try input.object(body));
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.createAppointment(conn, user, value);
    if (value.participants.len != 0) try dao.saveParticipants(conn, arena, value);
    try tx.commit();
    return value;
}

pub fn patchAppointment(s: *Session, arena: Arena, user: []const u8, id: []const u8, body: std.json.Value) !Appointment {
    const fields = try input.object(body);
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    var value = (try dao.getAppointment(conn, arena, user, id)) orelse return error.NotFound;
    try applyAppointment(&value, arena, fields);
    _ = try dao.updateAppointment(conn, user, id, value);
    if (fields.contains("participants")) try dao.saveParticipants(conn, arena, value);
    try tx.commit();
    return value;
}

pub fn deleteAppointment(s: *Session, user: []const u8, id: []const u8) !void {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    if (!try dao.deleteAppointment(conn, user, id)) return error.NotFound;
    try tx.commit();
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
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.createEntry(conn, user, value, data);
    try tx.commit();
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
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    var value = (try dao.getEntry(conn, arena, user, id)) orelse return error.NotFound;
    if (fields.get("kind")) |kind| _ = try input.choice(kind, &.{value.kind});
    try applyEntry(&value, fields);
    if (replacement != null) try attachmentUpdate(&value, fields, data);
    _ = try dao.updateEntry(conn, user, id, value, data, replacement != null);
    try tx.commit();
    return value;
}

pub fn deleteEntry(s: *Session, user: []const u8, id: []const u8) !void {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    if (!try dao.deleteEntry(conn, user, id)) return error.NotFound;
    try tx.commit();
}

pub fn addMessage(s: *Session, arena: Arena, user: []const u8, raw: []const u8) !dao.Message {
    const text = try input.text(.{ .string = raw }, 2000, true);
    const value: dao.Message = .{ .id = try s.id(arena), .author = (try s.user(arena, user)).name, .text = text, .at = try s.utcTimestamp(arena), .liked = false };
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.createMessage(conn, user, value);
    try tx.commit();
    return value;
}

pub fn setLike(s: *Session, arena: Arena, user: []const u8, id: []const u8, liked: bool) !dao.Message {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    // MySQL may report zero changed rows for an idempotent PUT.
    try dao.likeMessage(conn, user, id, liked);
    const result = (try dao.getMessage(conn, arena, user, id)) orelse return error.NotFound;
    try tx.commit();
    return result;
}

pub fn saveSettings(s: *Session, user: []const u8, value: Settings) !Settings {
    _ = try input.text(.{ .string = value.name }, 80, false);
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.putSettings(conn, user, value);
    try tx.commit();
    return value;
}
