const std = @import("std");
const db = @import("../dao/db.zig");
const dao = @import("../dao/tasks.zig");
const Session = @import("session.zig").Session;
const input = @import("input.zig");
const reminders = @import("task_reminders.zig");
const object = input.object;
const array = input.array;
const boolean = input.boolean;
const text = input.text;
const requiredText = input.requiredText;
const clearableText = input.clearableText;
const choice = input.choice;
const nullableDate = input.nullableDate;
const nullableTime = input.nullableTime;

const Allocator = std.mem.Allocator;
const Value = std.json.Value;
const Object = std.json.ObjectMap;
const eq = std.mem.eql;
const statuses = [_][]const u8{ "todo", "in_progress", "in_review", "completed" };
const priorities = [_][]const u8{ "normal", "high" };

fn expectedRevision(fields: Object) !i64 {
    const value = fields.get("revision") orelse return error.BadRequest;
    return switch (value) {
        .integer => |v| if (v > 0) v else error.BadRequest,
        else => error.BadRequest,
    };
}

pub const Task = dao.Task;
pub const Project = dao.Project;
pub const listProjects = dao.listProjects;

pub fn listTasks(s: *Session, arena: Allocator, user: []const u8) ![]Task {
    return readTasks(s, &s.db.source, arena, user);
}

pub fn readTasks(s: *Session, conn: anytype, arena: Allocator, user: []const u8) ![]Task {
    const items = try dao.listTasks(conn, arena, user);
    for (items) |*task| try reminders.setTimes(task, s.config.utc_offset_minutes);
    return items;
}

pub fn acknowledgeReminder(s: *Session, arena: Allocator, user: []const u8, id: []const u8, version: i64, at: i64) !void {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.lockReminder(conn, user, id);
    var task = try dao.getTask(conn, arena, user, id);
    try reminders.setTimes(&task, s.config.utc_offset_minutes);
    if (task.reminderVersion != version or task.reminderAt != at or at > s.now() or eq(u8, task.status, statuses[3])) return error.Conflict;
    if (task.reminderAcknowledged) return;
    try dao.acknowledgeReminder(conn, user, id, version);
    try tx.commit();
}

pub fn createProject(s: *Session, arena: Allocator, user: []const u8, body: Value) !Project {
    const project = try newProject(s, arena, try object(body));
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.saveProject(conn, user, project, true);
    try tx.commit();
    return project;
}

pub fn patchProject(s: *Session, arena: Allocator, user: []const u8, id: []const u8, body: Value) !Project {
    const fields = try object(body);
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.lockProject(conn, user, id);
    var project = try dao.getProject(conn, arena, user, id);
    try applyProject(&project, fields);
    try dao.saveProject(conn, user, project, false);
    try tx.commit();
    return project;
}

pub fn deleteProject(s: *Session, user: []const u8, id: []const u8) !void {
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.deleteProject(conn, user, id);
    try tx.commit();
}

pub fn createTask(s: *Session, arena: Allocator, user: []const u8, body: Value) !Task {
    const fields = try object(body);
    var task = try newTask(s, arena, fields);
    if (fields.get("status")) |value| task.status = try choice(value, statuses[0..2]);
    task.createdOn = try s.today(arena);
    try reminders.setTimes(&task, s.config.utc_offset_minutes);
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    try dao.requireProject(conn, arena, user, task.project);
    try dao.saveTask(conn, arena, user, task, null);
    try tx.commit();
    return task;
}

pub fn patchTask(s: *Session, arena: Allocator, user: []const u8, id: []const u8, body: Value) !Task {
    const fields = try object(body);
    const revision = try expectedRevision(fields);
    const status = if (fields.get("status")) |value| try choice(value, &statuses) else null;
    const restore = if (fields.get("restore")) |value| try boolean(value) else false;
    if (restore and status != null) return error.BadRequest;
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    var task = try dao.getTask(conn, arena, user, id);
    if (task.revision != revision) return error.Conflict;
    const previous_reminder_version = task.reminderVersion;
    try applyTask(&task, arena, fields);
    if (fields.contains("project")) try dao.requireProject(conn, arena, user, task.project);
    if (status) |target| {
        const today = if (eq(u8, target, statuses[3]) and !eq(u8, task.status, target)) try s.today(arena) else null;
        setStatus(&task, target, today);
    } else if (restore and eq(u8, task.status, statuses[3])) {
        setStatus(&task, task.statusBeforeCompletion orelse statuses[0], null);
    }
    try reminders.setTimes(&task, s.config.utc_offset_minutes);
    try dao.saveTask(conn, arena, user, task, previous_reminder_version);
    task.revision += 1;
    // An acknowledgement can race with the read on MySQL, without changing revision.
    task.reminderAcknowledged = try dao.reminderAcknowledged(conn, arena, user, id);
    try tx.commit();
    return task;
}

pub fn deleteTask(s: *Session, arena: Allocator, user: []const u8, id: []const u8, revision: i64) !void {
    if (revision < 1) return error.BadRequest;
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    const task = try dao.getTask(conn, arena, user, id);
    if (task.revision != revision) return error.Conflict;
    try dao.deleteTask(conn, user, id, revision);
    try tx.commit();
}

pub fn batchStatus(s: *Session, arena: Allocator, user: []const u8, body: Value) ![]Task {
    const fields = try object(body);
    const status = try choice(fields.get("status") orelse return error.BadRequest, &statuses);
    const values = try array(fields.get("items") orelse return error.BadRequest);
    if (values.len == 0) return error.BadRequest;
    var ids: std.StringHashMapUnmanaged(i64) = .empty;
    var updated: std.ArrayList(Task) = .empty;
    const today = if (eq(u8, status, statuses[3])) try s.today(arena) else null;
    var tx = try s.db.source.begin();
    defer tx.deinit();
    const conn = &tx;
    for (values) |value| {
        const item = try object(value);
        const id = try requiredText(item, "id", 128);
        const revision = try expectedRevision(item);
        const entry = try ids.getOrPut(arena, id);
        if (entry.found_existing) {
            if (entry.value_ptr.* != revision) return error.Conflict;
            continue;
        }
        entry.value_ptr.* = revision;
        var task = try dao.getTask(conn, arena, user, id);
        if (task.revision != revision) return error.Conflict;
        setStatus(&task, status, today);
        try reminders.setTimes(&task, s.config.utc_offset_minutes);
        try dao.saveStatus(conn, user, task);
        task.revision += 1;
        task.reminderAcknowledged = try dao.reminderAcknowledged(conn, arena, user, id);
        try updated.append(arena, task);
    }
    try tx.commit();
    return updated.items;
}

fn newProject(s: *Session, arena: Allocator, fields: Object) !Project {
    var project: Project = .{ .id = try s.id(arena), .name = "" };
    try applyProject(&project, fields);
    if (project.name.len == 0) return error.BadRequest;
    return project;
}

fn applyProject(project: *Project, fields: Object) !void {
    if (fields.get("name")) |value| project.name = try text(value, 200, true);
    if (fields.get("detail")) |value| project.detail = try clearableText(value, 2000);
    if (fields.get("dueDate")) |value| project.dueDate = try nullableDate(value);
}

fn newTask(s: *Session, arena: Allocator, fields: Object) !Task {
    var task: Task = .{ .id = try s.id(arena), .title = "" };
    try applyTask(&task, arena, fields);
    if (task.title.len == 0) return error.BadRequest;
    return task;
}

fn applyTask(task: *Task, arena: Allocator, fields: Object) !void {
    const previous = task.*;
    if (fields.get("title")) |value| task.title = try text(value, 200, true);
    if (fields.get("project")) |value| task.project = try clearableText(value, 128);
    if (fields.get("priority")) |value| task.priority = try choice(value, &priorities);
    if (fields.get("urgent")) |value| task.urgent = try boolean(value);
    if (fields.get("dueDate")) |value| task.dueDate = try nullableDate(value);
    if (fields.get("dueTime")) |value| task.dueTime = try nullableTime(value);
    if (task.dueDate == null) task.dueTime = null;
    try reminders.apply(task, previous, fields.get("reminderMinutes"));
    if (fields.get("description")) |value| task.description = try clearableText(value, 500);
    if (fields.get("tags")) |value| task.tags = try tags(arena, value);
    if (fields.get("subtasks")) |value| task.subtasks = try subtasks(arena, value);
}

fn setStatus(task: *Task, status: []const u8, today: ?[]const u8) void {
    if (eq(u8, task.status, status)) return;
    if (eq(u8, status, statuses[3])) {
        task.completedOn = today;
        task.statusBeforeCompletion = task.status;
    } else {
        task.completedOn = null;
        task.statusBeforeCompletion = null;
    }
    task.status = status;
}

fn tags(arena: Allocator, value: Value) ![]const []const u8 {
    if (value == .null) return &.{};
    const items = try array(value);
    if (items.len > 100) return error.BadRequest;
    const result = try arena.alloc([]const u8, items.len);
    for (items, result) |item, *tag| tag.* = try text(item, 200, true);
    return result;
}

fn subtasks(arena: Allocator, value: Value) ![]const dao.Subtask {
    if (value == .null) return &.{};
    const items = try array(value);
    if (items.len > 200) return error.BadRequest;
    const result = try arena.alloc(dao.Subtask, items.len);
    for (items, result) |item, *subtask| {
        const fields = try object(item);
        subtask.* = .{
            .title = try requiredText(fields, "title", 200),
            .completed = try boolean(fields.get("completed") orelse return error.BadRequest),
        };
    }
    return result;
}
