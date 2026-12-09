const std = @import("std");
const Value = std.json.Value;
const Object = std.json.ObjectMap;

pub fn object(value: Value) !Object {
    return if (value == .object) value.object else error.BadRequest;
}
pub fn array(value: Value) ![]const Value {
    return if (value == .array) value.array.items else error.BadRequest;
}
pub fn boolean(value: Value) !bool {
    return if (value == .bool) value.bool else error.BadRequest;
}
pub fn text(value: Value, max: usize, required: bool) ![]const u8 {
    if (value != .string or value.string.len > max * 4 or std.mem.indexOfScalar(u8, value.string, 0) != null) return error.BadRequest;
    const count = std.unicode.utf8CountCodepoints(value.string) catch return error.BadRequest;
    if (count > max or (required and std.mem.trim(u8, value.string, " \t\r\n").len == 0)) return error.BadRequest;
    return value.string;
}
pub fn requiredText(fields: Object, key: []const u8, max: usize) ![]const u8 {
    return text(fields.get(key) orelse return error.BadRequest, max, true);
}
pub fn clearableText(value: Value, max: usize) ![]const u8 {
    return if (value == .null) "" else text(value, max, false);
}
pub fn choice(value: Value, allowed: []const []const u8) ![]const u8 {
    if (value != .string) return error.BadRequest;
    for (allowed) |item| if (std.mem.eql(u8, value.string, item)) return item;
    return error.BadRequest;
}
fn digits(bytes: []const u8) !u16 {
    var result: u16 = 0;
    for (bytes) |byte| {
        if (!std.ascii.isDigit(byte)) return error.BadRequest;
        result = result * 10 + (byte - '0');
    }
    return result;
}
pub fn nullableDate(value: Value) !?[]const u8 {
    if (value == .null) return null;
    if (value != .string) return error.BadRequest;
    const date = value.string;
    if (date.len != 10 or date[4] != '-' or date[7] != '-') return error.BadRequest;
    const year = try digits(date[0..4]);
    const month = try digits(date[5..7]);
    const day = try digits(date[8..10]);
    const days = [_]u16{ 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };
    if (year == 0 or month == 0 or month > days.len or day == 0) return error.BadRequest;
    const leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0);
    if (day > days[month - 1] + @intFromBool(month == 2 and leap)) return error.BadRequest;
    return date;
}
pub fn nullableTime(value: Value) !?[]const u8 {
    if (value == .null) return null;
    if (value != .string) return error.BadRequest;
    const time = value.string;
    if (time.len != 5 or time[2] != ':' or try digits(time[0..2]) > 23 or try digits(time[3..5]) > 59) return error.BadRequest;
    return time;
}
