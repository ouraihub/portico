//! 日志层：结构化事件、字段白名单、输出 sink。
//!
//! 依赖方向：log → std。
//!
//! 设计要点：
//! - 事件名必须是 comptime 常量且为三段式 `<module>.<object>.<action>`
//! - 字段值只接受数字、布尔、枚举、TraceId、或显式 `Safe("常量")`；
//!   直接传 `[]const u8` 是编译错误。HTTP 日志最容易泄漏的就是字符串。
//! - 库代码不调用 `std.log`，也不安装全局 writer

const std = @import("std");

pub const Level = enum {
    debug,
    info,
    warn,
    err,

    fn label(self: Level) []const u8 {
        return @tagName(self);
    }
};

/// 显式标记「可以安全记录」的常量字符串。
/// 只用于程序内的常量或枚举名，不用于外部数据。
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

/// 16 字节的请求跟踪标识，日志里以 32 位 base16 输出。
pub const TraceId = struct {
    bytes: [16]u8 = @splat(0),
    set: bool = false,

    pub fn random(io: std.Io) TraceId {
        var self: TraceId = .{};
        std.Io.random(io, &self.bytes);
        self.set = true;
        return self;
    }

    /// 从入站 `x-trace-id` 头解析（32 位 base16）。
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

/// 校验事件名格式：`<module>.<object>.<action>`，三段且各段非空。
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
        if (dots != 2) {
            @compileError("event name must be <module>.<object>.<action>, got \"" ++ event ++ "\"");
        }
    }
}

/// JSONL 输出 sink。`writer` 必须线程安全（框架在多处加锁后写入）。
pub const Sink = struct {
    io: std.Io,
    writer: *std.Io.Writer,
    /// 0.17.1 的 `Io.Mutex.lock` 需要 io 参数。
    mutex: *std.Io.Mutex,

    pub fn write(self: Sink, line: []const u8) void {
        // 0.17.1 的 Io.Mutex：lock/unlock 都需要 io 参数
        self.mutex.lock(self.io) catch return;
        defer self.mutex.unlock(self.io);
        self.writer.writeAll(line) catch {};
        self.writer.writeAll("\n") catch {};
    }
};

/// 日志器。默认关闭：不配置 sink 时不输出任何内容。
pub const Logger = struct {
    io: std.Io,
    min_level: Level = .info,
    sink: ?Sink = null,
    trace: TraceId = .{},

    pub fn init(io: std.Io, min_level: Level) Logger {
        return .{ .io = io, .min_level = min_level };
    }

    /// 挂上 sink 后开始输出。
    pub fn withSink(self: Logger, sink: Sink) Logger {
        var copy = self;
        copy.sink = sink;
        return copy;
    }

    pub fn withTrace(self: Logger, trace: TraceId) Logger {
        var copy = self;
        copy.trace = trace;
        return copy;
    }

    pub fn debug(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.debug, event, fields);
    }
    pub fn info(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.info, event, fields);
    }
    pub fn warn(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.warn, event, fields);
    }
    pub fn err(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.err, event, fields);
    }

    fn emit(self: Logger, comptime level: Level, comptime event: []const u8, fields: anytype) void {
        comptime {
            validateEventName(event);
            // 字段白名单在编译期检查：任何字符串字段都会在这里失败
            switch (@typeInfo(@TypeOf(fields))) {
                .@"struct" => |st| {
                    for (st.field_types) |FT| {
                        if (!isLoggable(FT)) {
                            @compileError(
                                "log field type not loggable: " ++ @typeName(FT) ++
                                    " — use log.Safe(\"...\") for constants, " ++
                                    "or record a number/count instead",
                            );
                        }
                    }
                },
                else => @compileError("log fields must be an anonymous struct"),
            }
        }

        const sink = self.sink orelse return;
        if (@intFromEnum(level) < @intFromEnum(self.min_level)) return;

        var buf: [1024]u8 = undefined;
        var w: std.Io.Writer = .fixed(&buf);

        w.print("{{\"level\":\"{s}\",\"event\":\"{s}\"", .{ level.label(), event }) catch return;
        if (self.trace.set) {
            w.print(",\"trace\":\"{x}\"", .{self.trace.bytes}) catch return;
        }

        // 0.17.1：Struct 用并行数组，`std.meta.fieldNames` 返回切片不能用于 inline for
        switch (@typeInfo(@TypeOf(fields))) {
            .@"struct" => |st| {
                inline for (st.field_names, 0..) |name, i| {
                    const FT = st.field_types[i];
                    const value: FT = @field(fields, name);
                    w.print(",\"{s}\":", .{name}) catch return;
                    writeValue(&w, value) catch return;
                }
            },
            else => unreachable,
        }
        w.writeAll("}") catch return;

        sink.write(w.buffered());
    }
};

fn writeValue(w: *std.Io.Writer, value: anytype) !void {
    switch (@typeInfo(@TypeOf(value))) {
        .int, .comptime_int => try w.print("{d}", .{value}),
        .float => try w.print("{d}", .{value}),
        .bool => try w.writeAll(if (value) "true" else "false"),
        .@"enum" => try w.print("\"{s}\"", .{@tagName(value)}),
        .optional => |o| {
            if (value) |v| try writeValue(w, @as(o.child, v)) else try w.writeAll("null");
        },
        .@"struct" => |st| {
            if (st.field_names.len == 0 and @TypeOf(value) == Safe) {
                try w.print("\"{s}\"", .{value.text});
            } else if (@hasField(@TypeOf(value), "bytes")) {
                try w.print("\"{x}\"", .{value.bytes});
            } else {
                try w.writeAll("null");
            }
        },
        else => try w.writeAll("null"),
    }
}

// ---------------------------------------------------------------------------

const testing = std.testing;

test "event name validation accepts three segments" {
    comptime validateEventName("http.request.done");
    comptime validateEventName("config.load.failed");
    comptime validateEventName("server.listen.start");
}

test "trace id parse roundtrip" {
    const id = TraceId.parse("0123456789abcdef0123456789abcdef").?;
    try testing.expect(id.set);
    var buf: [32]u8 = undefined;
    const hex = try std.fmt.bufPrint(&buf, "{x}", .{id.bytes});
    try testing.expectEqualStrings("0123456789abcdef0123456789abcdef", hex);
}

test "trace id parse rejects bad input" {
    try testing.expect(TraceId.parse("short") == null);
    try testing.expect(TraceId.parse("zzzz456789abcdef0123456789abcdef") == null);
    try testing.expect(TraceId.parse("0123456789ABCDEF0123456789abcdef") != null);
}

test "loggable types" {
    try testing.expect(isLoggable(u32));
    try testing.expect(isLoggable(bool));
    try testing.expect(isLoggable(std.http.Status));
    try testing.expect(isLoggable(Safe));
    try testing.expect(isLoggable(TraceId));
    try testing.expect(isLoggable(?u32));
    try testing.expect(!isLoggable([]const u8));
    try testing.expect(!isLoggable([]u8));
    try testing.expect(!isLoggable(struct { a: u32 }));
}

test "Safe constants are loggable" {
    try testing.expectEqualStrings("fixed", Safe.init("fixed").text);
}

test "logger without sink emits nothing" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    var log = Logger.init(threaded.io(), .debug);
    // 不 panic、不输出即为通过
    log.info("test.object.action", .{ .value = 1 });
}
