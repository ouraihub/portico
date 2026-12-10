const std = @import("std");

pub const Level = enum {
    debug,
    info,
    warn,
    err,

    pub fn label(self: Level) []const u8 {
        return @tagName(self);
    }
};

/// A shared minimum level that can change while loggers are in use.
pub const LevelControl = struct {
    value: std.atomic.Value(u8),

    pub fn init(level: Level) LevelControl {
        return .{ .value = .init(@backingInt(level)) };
    }

    pub fn get(self: *const LevelControl) Level {
        return @fromBackingInt(@intCast(self.value.load(.monotonic)));
    }

    pub fn set(self: *LevelControl, level: Level) void {
        self.value.store(@backingInt(level), .monotonic);
    }
};

/// 显式标记「可以安全记录」的常量字符串。
pub const Safe = struct {
    text: []const u8,

    pub fn init(comptime s: []const u8) Safe {
        return .{ .text = s };
    }
};

/// 可以写入日志的字段值类型。
pub fn isLoggable(comptime T: type) bool {
    return switch (@typeInfo(T)) {
        .int, .comptime_int, .float, .bool => true,
        .@"enum" => true,
        .optional => |o| isLoggable(o.child),
        .@"struct" => T == Safe or T == TraceId,
        else => false,
    };
}

/// 16 字节的请求跟踪标识。
pub const TraceId = struct {
    bytes: [16]u8 = @splat(0),
    set: bool = false,

    pub fn random(io: std.Io) TraceId {
        var self: TraceId = .{};
        std.Io.random(io, &self.bytes);
        self.set = true;
        return self;
    }

    pub fn parse(text: []const u8) ?TraceId {
        if (text.len != 32) return null;
        var self: TraceId = .{ .set = true };
        var i: usize = 0;
        while (i < 16) : (i += 1) {
            const hi = hexVal(text[i * 2]) orelse return null;
            const lo = hexVal(text[i * 2 + 1]) orelse return null;
            self.bytes[i] = (hi << 4) | lo;
        }
        return self;
    }

    fn hexVal(c: u8) ?u8 {
        return switch (c) {
            '0'...'9' => c - '0',
            'a'...'f' => c - 'a' + 10,
            'A'...'F' => c - 'A' + 10,
            else => null,
        };
    }
};

/// 校验事件名格式：`<module>.<object>.<action>`。
pub fn validateEventName(comptime event: []const u8) void {
    comptime {
        var dots: usize = 0;
        var i: usize = 0;
        var seg_len: usize = 0;
        while (i < event.len) : (i += 1) {
            if (event[i] == '.') {
                if (seg_len == 0) @compileError("event name has empty segment: \"" ++ event ++ "\"");
                dots += 1;
                seg_len = 0;
            } else {
                seg_len += 1;
            }
        }
        if (seg_len == 0) @compileError("event name has empty segment: \"" ++ event ++ "\"");
        if (dots != 2) @compileError("event name must be <module>.<object>.<action>, got \"" ++ event ++ "\"");
    }
}
