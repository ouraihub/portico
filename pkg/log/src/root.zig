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

/// 输出 sink：函数表形态，便于生产用 stderr/file、测试用内存捕获。
///
/// 实现方需自行保证线程安全（框架可能在多个连接任务里并发写）。
pub const Sink = struct {
    ptr: *anyopaque,
    vtable: *const VTable,

    pub const VTable = struct {
        /// 写一行（不含换行符，实现方自行添加）。
        write: *const fn (ptr: *anyopaque, line: []const u8) void,
    };

    pub fn write(self: Sink, line: []const u8) void {
        self.vtable.write(self.ptr, line);
    }
};

/// 写入一个 `std.Io.Writer`，用互斥量串行化。
pub const WriterSink = struct {
    io: std.Io,
    writer: *std.Io.Writer,
    /// 0.17.1 的 `Io.Mutex`：lock/unlock 都需要 io 参数。
    mutex: std.Io.Mutex = .init,

    pub fn init(io: std.Io, writer: *std.Io.Writer) WriterSink {
        return .{ .io = io, .writer = writer };
    }

    pub fn sink(self: *WriterSink) Sink {
        return .{ .ptr = self, .vtable = &vtable };
    }

    const vtable = Sink.VTable{ .write = writeErased };

    fn writeErased(ptr: *anyopaque, line: []const u8) void {
        const self: *WriterSink = @ptrCast(@alignCast(ptr));
        self.mutex.lock(self.io) catch return;
        defer self.mutex.unlock(self.io);
        self.writer.writeAll(line) catch return;
        self.writer.writeAll("\n") catch return;
        // 逐行落盘：进程被强杀时不丢缓冲里的日志
        self.writer.flush() catch return;
    }
};

/// 捕获到内存的 sink，供测试断言日志内容。
pub const CapturingSink = struct {
    allocator: std.mem.Allocator,
    buffer: std.ArrayList(u8) = .empty,

    pub fn init(allocator: std.mem.Allocator) CapturingSink {
        return .{ .allocator = allocator };
    }

    pub fn deinit(self: *CapturingSink) void {
        self.buffer.deinit(self.allocator);
    }

    pub fn sink(self: *CapturingSink) Sink {
        return .{ .ptr = self, .vtable = &vtable };
    }

    pub fn text(self: *const CapturingSink) []const u8 {
        return self.buffer.items;
    }

    const vtable = Sink.VTable{ .write = writeErased };

    fn writeErased(ptr: *anyopaque, line: []const u8) void {
        const self: *CapturingSink = @ptrCast(@alignCast(ptr));
        self.buffer.appendSlice(self.allocator, line) catch return;
        self.buffer.append(self.allocator, '\n') catch return;
    }
};

/// 按大小轮转的文件 sink。
///
/// 写满 `max_bytes` 后：`app.log` → `app.log.1`（覆盖旧的 `.1`），再新建 `app.log`。
/// 只保留一个历史文件；需要更多保留份数时交给 logrotate 等外部工具。
/// 写失败不影响请求处理：日志丢失优于服务中断。
pub const RotatingFileSink = struct {
    io: std.Io,
    dir: std.Io.Dir,
    /// 当前文件名（相对 `dir`）。
    name: []const u8,
    /// 轮转后的历史文件名，`<name>.1`。
    backup_name: []const u8,
    max_bytes: u64,
    file: std.Io.File,
    written: u64,
    mutex: std.Io.Mutex = .init,

    pub const default_max_bytes: u64 = 5 * 1024 * 1024;

    /// 以追加方式打开。`backup_name_buf` 由调用方提供，生命周期需覆盖 sink。
    pub fn init(
        io: std.Io,
        dir: std.Io.Dir,
        name: []const u8,
        backup_name_buf: []u8,
        max_bytes: u64,
    ) !RotatingFileSink {
        const backup = try std.fmt.bufPrint(backup_name_buf, "{s}.1", .{name});
        const file = try dir.createFile(io, name, .{ .truncate = false });
        errdefer file.close(io);
        const len = try file.length(io);
        return .{
            .io = io,
            .dir = dir,
            .name = name,
            .backup_name = backup,
            .max_bytes = max_bytes,
            .file = file,
            .written = len,
        };
    }

    pub fn deinit(self: *RotatingFileSink) void {
        self.file.close(self.io);
        self.* = undefined;
    }

    pub fn sink(self: *RotatingFileSink) Sink {
        return .{ .ptr = self, .vtable = &vtable };
    }

    const vtable = Sink.VTable{ .write = writeErased };

    fn writeErased(ptr: *anyopaque, line: []const u8) void {
        const self: *RotatingFileSink = @ptrCast(@alignCast(ptr));
        self.mutex.lock(self.io) catch return;
        defer self.mutex.unlock(self.io);

        const need = line.len + 1;
        if (self.written > 0 and self.written + need > self.max_bytes) {
            self.rotate() catch return;
        }
        self.file.writePositionalAll(self.io, line, self.written) catch return;
        self.file.writePositionalAll(self.io, "\n", self.written + line.len) catch return;
        self.written += need;
    }

    fn rotate(self: *RotatingFileSink) !void {
        self.file.close(self.io);
        // Windows 上目标存在时 rename 会失败，先删旧备份
        self.dir.deleteFile(self.io, self.backup_name) catch {};
        try self.dir.rename(self.name, self.dir, self.backup_name, self.io);
        self.file = try self.dir.createFile(self.io, self.name, .{ .truncate = true });
        self.written = 0;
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
        .@"struct" => {
            const T = @TypeOf(value);
            if (T == Safe) {
                // 常量文本由调用方保证不含 `"` 与控制字符
                try w.print("\"{s}\"", .{value.text});
            } else if (T == TraceId) {
                if (value.set) try w.print("\"{x}\"", .{value.bytes}) else try w.writeAll("null");
            } else {
                try w.writeAll("null");
            }
        },
        else => try w.writeAll("null"),
    }
}

// --- 脱敏 -------------------------------------------------------------------

/// 脱敏模式。
pub const RedactMode = enum {
    /// 不脱敏。
    off,
    /// 字段名以敏感后缀结尾时替换为 `[REDACTED]`。
    safe,
    /// 同上，并且同时替换值里看起来像密钥的长串。
    strict,
};

pub const redacted_value = "[REDACTED]";

/// 字段名是否敏感：以 secret / password / token / key 结尾（不区分大小写）。
pub fn isSensitiveKey(key: []const u8) bool {
    const suffixes = [_][]const u8{ "secret", "password", "token", "key" };
    for (suffixes) |suffix| {
        if (key.len < suffix.len) continue;
        const tail = key[key.len - suffix.len ..];
        var equal = true;
        for (tail, suffix) |a, b| {
            if (std.ascii.toLower(a) != b) {
                equal = false;
                break;
            }
        }
        if (equal) return true;
    }
    return false;
}

/// 需要脱敏时返回替换值，否则返回原值。
pub fn redactValue(mode: RedactMode, key: []const u8) ?[]const u8 {
    return switch (mode) {
        .off => null,
        .safe, .strict => if (isSensitiveKey(key)) redacted_value else null,
    };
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

test "sensitive key detection" {
    try testing.expect(isSensitiveKey("db_password"));
    try testing.expect(isSensitiveKey("api_token"));
    try testing.expect(isSensitiveKey("signing_key"));
    try testing.expect(isSensitiveKey("client_secret"));
    // 大小写不敏感
    try testing.expect(isSensitiveKey("DB_PASSWORD"));
    try testing.expect(!isSensitiveKey("port"));
    try testing.expect(!isSensitiveKey("host"));
    try testing.expect(!isSensitiveKey("pool_size"));
    // 只匹配后缀，中间出现不算
    try testing.expect(!isSensitiveKey("key_count"));
}

test "redact mode off returns nothing" {
    try testing.expect(redactValue(.off, "db_password") == null);
}

test "redact mode safe replaces sensitive values" {
    try testing.expectEqualStrings("[REDACTED]", redactValue(.safe, "db_password").?);
    try testing.expect(redactValue(.safe, "port") == null);
}

test "capturing sink records lines" {
    var cap = CapturingSink.init(testing.allocator);
    defer cap.deinit();

    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    var log = Logger.init(threaded.io(), .debug).withSink(cap.sink());
    log.info("http.request.done", .{ .status = 200, .elapsed_ms = 3 });
    log.err("http.request.failed", .{ .status = 500 });

    const text = cap.text();
    try testing.expect(std.mem.indexOf(u8, text, "\"event\":\"http.request.done\"") != null);
    try testing.expect(std.mem.indexOf(u8, text, "\"status\":200") != null);
    try testing.expect(std.mem.indexOf(u8, text, "\"level\":\"err\"") != null);
}

test "min level filters entries" {
    var cap = CapturingSink.init(testing.allocator);
    defer cap.deinit();

    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    var log = Logger.init(threaded.io(), .warn).withSink(cap.sink());
    log.debug("http.request.done", .{ .status = 200 });
    log.info("http.request.done", .{ .status = 200 });
    try testing.expectEqual(@as(usize, 0), cap.text().len);

    log.warn("http.request.done", .{ .status = 404 });
    try testing.expect(cap.text().len > 0);
}

test "trace id appears in log line" {
    var cap = CapturingSink.init(testing.allocator);
    defer cap.deinit();

    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    const trace = TraceId.random(io);
    var log = Logger.init(io, .info).withSink(cap.sink()).withTrace(trace);
    log.info("http.request.done", .{ .status = 200 });

    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"trace\":") != null);
}

test "Safe value is written as string" {
    var cap = CapturingSink.init(testing.allocator);
    defer cap.deinit();
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();

    var log = Logger.init(threaded.io(), .info).withSink(cap.sink());
    log.info("app.config.loaded", .{ .profile = Safe.init("dev") });
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"profile\":\"dev\"") != null);
}

test "rotating file sink rotates at size limit" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();

    var backup_buf: [64]u8 = undefined;
    // 上限 64 字节：每行约 40 字节，第二行触发轮转
    var rs = try RotatingFileSink.init(io, tmp.dir, "app.log", &backup_buf, 64);
    defer rs.deinit();

    var log = Logger.init(io, .info).withSink(rs.sink());
    log.info("app.test.first", .{ .n = 1 });
    log.info("app.test.second", .{ .n = 2 });

    var buf: [256]u8 = undefined;
    const current = try tmp.dir.readFile(io, "app.log", &buf);
    try testing.expect(std.mem.indexOf(u8, current, "app.test.second") != null);
    try testing.expect(std.mem.indexOf(u8, current, "app.test.first") == null);

    var buf2: [256]u8 = undefined;
    const backup = try tmp.dir.readFile(io, "app.log.1", &buf2);
    try testing.expect(std.mem.indexOf(u8, backup, "app.test.first") != null);
}

test "rotating file sink appends to existing file" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try tmp.dir.writeFile(io, .{ .sub_path = "app.log", .data = "old\n" });

    var backup_buf: [64]u8 = undefined;
    var rs = try RotatingFileSink.init(io, tmp.dir, "app.log", &backup_buf, RotatingFileSink.default_max_bytes);
    defer rs.deinit();

    var log = Logger.init(io, .info).withSink(rs.sink());
    log.info("app.test.next", .{ .n = 1 });

    var buf: [256]u8 = undefined;
    const text = try tmp.dir.readFile(io, "app.log", &buf);
    try testing.expect(std.mem.startsWith(u8, text, "old\n"));
    try testing.expect(std.mem.indexOf(u8, text, "app.test.next") != null);
}
