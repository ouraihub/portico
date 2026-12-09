const std = @import("std");
const db = @import("db.zig");
const Allocator = std.mem.Allocator;
const Conn = db.Conn;
const Stmt = db.Stmt;

pub const Subtask = struct { title: []const u8, completed: bool };
pub const Project = struct {
    id: []const u8,
    name: []const u8,
    detail: []const u8 = "",
    dueDate: ?[]const u8 = null,
};
pub const Task = struct {
    id: []const u8,
    title: []const u8,
    project: []const u8 = "",
    status: []const u8 = "待办",
    priority: []const u8 = "普通",
    urgent: bool = false,
    dueDate: ?[]const u8 = null,
    dueTime: ?[]const u8 = null,
    reminderMinutes: ?i64 = null,
    reminderVersion: i64 = 0,
    reminderAcknowledged: bool = false,
    dueAt: ?i64 = null,
    reminderAt: ?i64 = null,
    description: []const u8 = "",
    tags: []const []const u8 = &.{},
    subtasks: []const Subtask = &.{},
    createdOn: ?[]const u8 = null,
    completedOn: ?[]const u8 = null,
    statusBeforeCompletion: ?[]const u8 = null,
};

const project_columns = "SELECT id,name,detail,due_date FROM projects WHERE user_id=?1";
const task_columns = "SELECT id,title,project_id,status,priority,urgent,due_date,due_time,description,tags,subtasks,created_on,completed_on,status_before_completion,reminder_minutes,reminder_version,reminder_acknowledged FROM tasks WHERE user_id=?1";

pub fn listProjects(conn: Conn, arena: Allocator, user: []const u8) ![]Project {
    const stmt = try conn.prepare(project_columns ++ " ORDER BY id");
    defer stmt.deinit();
    try stmt.bind(1, user);
    var result: std.ArrayList(Project) = .empty;
    while (try stmt.step()) try result.append(arena, try readProject(stmt, arena));
    return result.items;
}

pub fn listTasks(conn: Conn, arena: Allocator, user: []const u8) ![]Task {
    const stmt = try conn.prepare(task_columns ++ " ORDER BY id");
    defer stmt.deinit();
    try stmt.bind(1, user);
    var result: std.ArrayList(Task) = .empty;
    while (try stmt.step()) try result.append(arena, try readTask(stmt, arena));
    return result.items;
}

pub fn getProject(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !Project {
    const stmt = try conn.prepare(project_columns ++ " AND id=?2");
    defer stmt.deinit();
    try bindAll(stmt, .{ user, id });
    if (!try stmt.step()) return error.NotFound;
    return readProject(stmt, arena);
}

pub fn getTask(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !Task {
    const stmt = try conn.prepare(task_columns ++ " AND id=?2");
    defer stmt.deinit();
    try bindAll(stmt, .{ user, id });
    if (!try stmt.step()) return error.NotFound;
    return readTask(stmt, arena);
}

pub fn requireProject(conn: Conn, user: []const u8, id: []const u8) !void {
    if (id.len == 0) return;
    const stmt = try conn.prepare("SELECT 1 FROM projects WHERE user_id=?1 AND id=?2");
    defer stmt.deinit();
    try bindAll(stmt, .{ user, id });
    if (!try stmt.step()) return error.NotFound;
}

pub fn saveProject(conn: Conn, user: []const u8, project: Project, insert: bool) !void {
    try execute(conn, if (insert)
        "INSERT INTO projects(user_id,id,name,detail,due_date) VALUES(?1,?2,?3,?4,?5)"
    else
        "UPDATE projects SET name=?3,detail=?4,due_date=?5 WHERE user_id=?1 AND id=?2", .{ user, project.id, project.name, project.detail, project.dueDate });
}

pub fn saveTask(conn: Conn, arena: Allocator, user: []const u8, task: Task, insert: bool) !void {
    const project: ?[]const u8 = if (task.project.len == 0) null else task.project;
    const tags = try std.json.Stringify.valueAlloc(arena, task.tags, .{});
    const subtasks = try std.json.Stringify.valueAlloc(arena, task.subtasks, .{});
    try execute(conn, if (insert)
        "INSERT INTO tasks(user_id,id,project_id,title,status,priority,urgent,due_date,due_time,description,tags,subtasks,created_on,completed_on,status_before_completion,reminder_minutes,reminder_version,reminder_acknowledged) VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,?18)"
    else
        "UPDATE tasks SET project_id=?3,title=?4,status=?5,priority=?6,urgent=?7,due_date=?8,due_time=?9,description=?10,tags=?11,subtasks=?12,created_on=?13,completed_on=?14,status_before_completion=?15,reminder_minutes=?16,reminder_version=?17,reminder_acknowledged=?18 WHERE user_id=?1 AND id=?2", .{ user, task.id, project, task.title, task.status, task.priority, task.urgent, task.dueDate, task.dueTime, task.description, tags, subtasks, task.createdOn, task.completedOn, task.statusBeforeCompletion, task.reminderMinutes, task.reminderVersion, task.reminderAcknowledged });
}

pub fn acknowledgeReminder(conn: Conn, user: []const u8, id: []const u8) !void {
    try execute(conn, "UPDATE tasks SET reminder_acknowledged=1 WHERE user_id=?1 AND id=?2", .{ user, id });
}

pub fn saveStatus(conn: Conn, user: []const u8, task: Task) !void {
    try execute(conn, "UPDATE tasks SET status=?3,completed_on=?4,status_before_completion=?5 WHERE user_id=?1 AND id=?2", .{ user, task.id, task.status, task.completedOn, task.statusBeforeCompletion });
}

pub fn deleteProject(conn: Conn, user: []const u8, id: []const u8) !void {
    try execute(conn, "UPDATE tasks SET project_id=NULL WHERE user_id=?1 AND project_id=?2", .{ user, id });
    try execute(conn, "DELETE FROM projects WHERE user_id=?1 AND id=?2", .{ user, id });
    if (conn.changes() == 0) return error.NotFound;
}

pub fn deleteTask(conn: Conn, user: []const u8, id: []const u8) !void {
    try execute(conn, "DELETE FROM tasks WHERE user_id=?1 AND id=?2", .{ user, id });
    if (conn.changes() == 0) return error.NotFound;
}

fn readProject(stmt: Stmt, arena: Allocator) !Project {
    return .{
        .id = try arena.dupe(u8, stmt.text(0).?),
        .name = try arena.dupe(u8, stmt.text(1).?),
        .detail = try arena.dupe(u8, stmt.text(2).?),
        .dueDate = try copyOptional(arena, stmt.text(3)),
    };
}

fn readTask(stmt: Stmt, arena: Allocator) !Task {
    return .{
        .id = try arena.dupe(u8, stmt.text(0).?),
        .title = try arena.dupe(u8, stmt.text(1).?),
        .project = (try copyOptional(arena, stmt.text(2))) orelse "",
        .status = try arena.dupe(u8, stmt.text(3).?),
        .priority = try arena.dupe(u8, stmt.text(4).?),
        .urgent = stmt.int(5) != 0,
        .dueDate = try copyOptional(arena, stmt.text(6)),
        .dueTime = try copyOptional(arena, stmt.text(7)),
        .description = try arena.dupe(u8, stmt.text(8).?),
        .tags = try std.json.parseFromSliceLeaky([]const []const u8, arena, stmt.text(9).?, .{ .allocate = .alloc_always }),
        .subtasks = try std.json.parseFromSliceLeaky([]const Subtask, arena, stmt.text(10).?, .{ .allocate = .alloc_always }),
        .createdOn = try copyOptional(arena, stmt.text(11)),
        .completedOn = try copyOptional(arena, stmt.text(12)),
        .statusBeforeCompletion = try copyOptional(arena, stmt.text(13)),
        .reminderMinutes = stmt.intOptional(14),
        .reminderVersion = stmt.int(15),
        .reminderAcknowledged = stmt.int(16) != 0,
    };
}

fn copyOptional(arena: Allocator, text: ?[]const u8) !?[]const u8 {
    return if (text) |value| try arena.dupe(u8, value) else null;
}

fn bindAll(stmt: Stmt, params: anytype) !void {
    inline for (params, 1..) |param, index| try stmt.bind(index, param);
}

fn execute(conn: Conn, sql: [:0]const u8, params: anytype) !void {
    const stmt = try conn.prepare(sql);
    defer stmt.deinit();
    try bindAll(stmt, params);
    _ = try stmt.step();
}
