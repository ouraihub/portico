const std = @import("std");

/// 输出 sink：函数表形态，便于生产用 stderr/file、测试用内存捕获。
pub const Sink = struct {
    ptr: *anyopaque,
    vtable: *const VTable,

    pub const VTable = struct {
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
pub const RotatingFileSink = struct {
    io: std.Io,
    dir: std.Io.Dir,
    name: []const u8,
    backup_name: []const u8,
    max_bytes: u64,
    file: std.Io.File,
    written: u64,
    mutex: std.Io.Mutex = .init,

    pub const default_max_bytes: u64 = 5 * 1024 * 1024;

    pub fn init(io: std.Io, dir: std.Io.Dir, name: []const u8, backup_name_buf: []u8, max_bytes: u64) !RotatingFileSink {
        const backup = try std.fmt.bufPrint(backup_name_buf, "{s}.1", .{name});
        const file = try dir.createFile(io, name, .{ .truncate = false });
        errdefer file.close(io);
        const len = try file.length(io);
        return .{ .io = io, .dir = dir, .name = name, .backup_name = backup, .max_bytes = max_bytes, .file = file, .written = len };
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
        if (self.written > 0 and self.written + need > self.max_bytes) self.rotate() catch return;
        self.file.writePositionalAll(self.io, line, self.written) catch return;
        self.file.writePositionalAll(self.io, "\n", self.written + line.len) catch return;
        self.written += need;
    }

    fn rotate(self: *RotatingFileSink) !void {
        self.file.close(self.io);
        self.dir.deleteFile(self.io, self.backup_name) catch {};
        try self.dir.rename(self.name, self.dir, self.backup_name, self.io);
        self.file = try self.dir.createFile(self.io, self.name, .{ .truncate = true });
        self.written = 0;
    }
};
