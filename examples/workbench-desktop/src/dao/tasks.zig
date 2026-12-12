const std = @import("std");
const Conn = @import("db.zig").Conn;
const Allocator = std.mem.Allocator;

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
    status: []const u8 = "todo",
    priority: []const u8 = "normal",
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
    revision: i64 = 1,
};

const TaskRow = struct {
    id: []const u8,
    title: []const u8,
    project_id: ?[]const u8,
    status: []const u8,
    priority: []const u8,
    urgent: i64,
    due_date: ?[]const u8,
    due_time: ?[]const u8,
    description: []const u8,
    tags: []const u8,
    subtasks: []const u8,
    created_on: ?[]const u8,
    completed_on: ?[]const u8,
    status_before_completion: ?[]const u8,
    reminder_minutes: ?i64,
    reminder_version: i64,
    reminder_acknowledged: i64,
    revision: i64,

    fn decode(row: TaskRow, arena: Allocator) !Task {
        return .{
            .id = row.id,
            .title = row.title,
            .project = row.project_id orelse "",
            .status = row.status,
            .priority = row.priority,
            .urgent = row.urgent != 0,
            .dueDate = row.due_date,
            .dueTime = row.due_time,
            .description = row.description,
            .tags = try std.json.parseFromSliceLeaky([]const []const u8, arena, row.tags, .{}),
            .subtasks = try std.json.parseFromSliceLeaky([]const Subtask, arena, row.subtasks, .{}),
            .createdOn = row.created_on,
            .completedOn = row.completed_on,
            .statusBeforeCompletion = row.status_before_completion,
            .reminderMinutes = row.reminder_minutes,
            .reminderVersion = row.reminder_version,
            .reminderAcknowledged = row.reminder_acknowledged != 0,
            .revision = row.revision,
        };
    }
};

const project_columns = "SELECT id,name,detail,due_date AS dueDate FROM projects WHERE user_id=?";
const task_columns = "SELECT id,title,project_id,status,priority,urgent,due_date,due_time,description,tags,subtasks,created_on,completed_on,status_before_completion,reminder_minutes,reminder_version,reminder_acknowledged,revision FROM tasks WHERE user_id=?";

pub fn listProjects(conn: anytype, arena: Allocator, user: []const u8) ![]Project {
    return conn.query(Project, project_columns ++ " ORDER BY id", .{user}, arena);
}

pub fn listTasks(conn: anytype, arena: Allocator, user: []const u8) ![]Task {
    const rows = try conn.query(TaskRow, task_columns ++ " ORDER BY id", .{user}, arena);
    const result = try arena.alloc(Task, rows.len);
    for (rows, result) |row, *task| task.* = try row.decode(arena);
    return result;
}

pub fn getProject(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !Project {
    return (try conn.queryOne(Project, project_columns ++ " AND id=?", .{ user, id }, arena)) orelse error.NotFound;
}

pub fn getTask(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !Task {
    const row = (try conn.queryOne(TaskRow, task_columns ++ " AND id=?", .{ user, id }, arena)) orelse return error.NotFound;
    return row.decode(arena);
}

pub fn reminderAcknowledged(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !bool {
    const row = (try conn.queryOne(struct { reminder_acknowledged: i64 }, "SELECT reminder_acknowledged FROM tasks WHERE user_id=? AND id=?", .{ user, id }, arena)) orelse return error.NotFound;
    return row.reminder_acknowledged != 0;
}

pub fn requireProject(conn: Conn, arena: Allocator, user: []const u8, id: []const u8) !void {
    if (id.len == 0) return;
    try lockProject(conn, user, id);
    _ = try getProject(conn, arena, user, id);
}

pub fn lockProject(conn: Conn, user: []const u8, id: []const u8) !void {
    // Serialize read-modify-write patches without dialect-specific row locking.
    _ = try conn.exec("UPDATE projects SET name=name WHERE user_id=? AND id=?", .{ user, id });
}

pub fn saveProject(conn: Conn, user: []const u8, project: Project, insert: bool) !void {
    _ = if (insert)
        try conn.exec("INSERT INTO projects(name,detail,due_date,user_id,id) VALUES(?,?,?,?,?)", .{ project.name, project.detail, project.dueDate, user, project.id })
    else
        try conn.exec("UPDATE projects SET name=?,detail=?,due_date=? WHERE user_id=? AND id=?", .{ project.name, project.detail, project.dueDate, user, project.id });
}

pub fn saveTask(conn: Conn, arena: Allocator, user: []const u8, task: Task, previous_reminder_version: ?i64) !void {
    const project: ?[]const u8 = if (task.project.len == 0) null else task.project;
    const tags = try std.json.Stringify.valueAlloc(arena, task.tags, .{});
    const subtasks = try std.json.Stringify.valueAlloc(arena, task.subtasks, .{});
    const fields = .{ project, task.title, task.status, task.priority, @as(i64, @intFromBool(task.urgent)), task.dueDate, task.dueTime, task.description, tags, subtasks, task.createdOn, task.completedOn, task.statusBeforeCompletion, task.reminderMinutes, task.reminderVersion };
    if (previous_reminder_version) |previous| {
        const result = try conn.exec("UPDATE tasks SET project_id=?,title=?,status=?,priority=?,urgent=?,due_date=?,due_time=?,description=?,tags=?,subtasks=?,created_on=?,completed_on=?,status_before_completion=?,reminder_minutes=?,reminder_version=?,reminder_acknowledged=CASE WHEN ?=1 THEN 0 ELSE reminder_acknowledged END,revision=revision+1 WHERE user_id=? AND id=? AND revision=?", fields ++ .{ @as(i64, @intFromBool(previous != task.reminderVersion)), user, task.id, task.revision });
        if (result.affected_rows == 0) return error.Conflict;
    } else {
        _ = try conn.exec("INSERT INTO tasks(project_id,title,status,priority,urgent,due_date,due_time,description,tags,subtasks,created_on,completed_on,status_before_completion,reminder_minutes,reminder_version,reminder_acknowledged,user_id,id,revision) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", fields ++ .{ @as(i64, @intFromBool(task.reminderAcknowledged)), user, task.id, task.revision });
    }
}

pub fn lockReminder(conn: Conn, user: []const u8, id: []const u8) !void {
    // Keep schedule and status stable from validation through acknowledgement.
    _ = try conn.exec("UPDATE tasks SET reminder_acknowledged=reminder_acknowledged WHERE user_id=? AND id=?", .{ user, id });
}

pub fn acknowledgeReminder(conn: Conn, user: []const u8, id: []const u8, version: i64) !void {
    const result = try conn.exec("UPDATE tasks SET reminder_acknowledged=1 WHERE user_id=? AND id=? AND reminder_version=? AND status<>'completed'", .{ user, id, version });
    if (result.affected_rows == 0) return error.Conflict;
}

pub fn saveStatus(conn: Conn, user: []const u8, task: Task) !void {
    const result = try conn.exec("UPDATE tasks SET status=?,completed_on=?,status_before_completion=?,revision=revision+1 WHERE user_id=? AND id=? AND revision=?", .{ task.status, task.completedOn, task.statusBeforeCompletion, user, task.id, task.revision });
    if (result.affected_rows == 0) return error.Conflict;
}

pub fn deleteProject(conn: Conn, user: []const u8, id: []const u8) !void {
    try lockProject(conn, user, id);
    _ = try conn.exec("UPDATE tasks SET project_id=NULL,revision=revision+1 WHERE user_id=? AND project_id=?", .{ user, id });
    const result = try conn.exec("DELETE FROM projects WHERE user_id=? AND id=?", .{ user, id });
    if (result.affected_rows == 0) return error.NotFound;
}

pub fn deleteTask(conn: Conn, user: []const u8, id: []const u8, revision: i64) !void {
    const result = try conn.exec("DELETE FROM tasks WHERE user_id=? AND id=? AND revision=?", .{ user, id, revision });
    if (result.affected_rows == 0) return error.Conflict;
}
