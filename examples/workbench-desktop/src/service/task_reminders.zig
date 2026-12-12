const std = @import("std");
const Task = @import("../dao/tasks.zig").Task;

pub fn apply(task: *Task, previous: Task, value: ?std.json.Value) !void {
    if (value) |minutes| task.reminderMinutes = switch (minutes) {
        .null => null,
        .integer => switch (minutes.integer) {
            0, 5, 15, 60 => minutes.integer,
            else => return error.BadRequest,
        },
        else => return error.BadRequest,
    };
    if (task.dueDate == null or task.dueTime == null) {
        if (value != null and task.reminderMinutes != null) return error.BadRequest;
        task.reminderMinutes = null;
    }
    if (task.reminderMinutes != previous.reminderMinutes or !same(task.dueDate, previous.dueDate) or !same(task.dueTime, previous.dueTime)) {
        task.reminderVersion += 1;
        task.reminderAcknowledged = false;
    }
}

fn same(a: ?[]const u8, b: ?[]const u8) bool {
    if (a) |bytes| return std.mem.eql(u8, bytes, b orelse return false);
    return b == null;
}

pub fn setTimes(task: *Task, offset_minutes: i16) !void {
    task.dueAt = null;
    task.reminderAt = null;
    const date = task.dueDate orelse return;
    const time = task.dueTime orelse return;
    const epoch = std.time.epoch;
    const year = try std.fmt.parseInt(u16, date[0..4], 10);
    const month = try std.fmt.parseInt(u4, date[5..7], 10);
    const day = try std.fmt.parseInt(u5, date[8..10], 10);
    const hour = try std.fmt.parseInt(u5, time[0..2], 10);
    const minute = try std.fmt.parseInt(u6, time[3..5], 10);
    var days = daysBeforeYear(year) - daysBeforeYear(epoch.epoch_year) + @as(i64, day) - 1;
    for (1..month) |m| days += epoch.getDaysInMonth(year, @fromBackingInt(@intCast(m)));
    const due = days * epoch.secs_per_day + (@as(i64, hour) * 60 + minute - offset_minutes) * 60;
    task.dueAt = due;
    if (task.reminderMinutes) |minutes| task.reminderAt = due - minutes * 60;
}

fn daysBeforeYear(year: u16) i64 {
    const previous: i64 = @as(i64, year) - 1;
    return previous * 365 + @divFloor(previous, 4) - @divFloor(previous, 100) + @divFloor(previous, 400);
}
