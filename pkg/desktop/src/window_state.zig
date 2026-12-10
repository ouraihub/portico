const std = @import("std");
const Io = std.Io;

pub const State = struct {
    version: u8 = 1,
    left: i32,
    top: i32,
    right: i32,
    bottom: i32,
    maximized: bool,

    pub fn valid(self: State) bool {
        const width = @as(i64, self.right) - self.left;
        const height = @as(i64, self.bottom) - self.top;
        return self.version == 1 and width > 0 and width <= 32768 and height > 0 and height <= 32768;
    }
};

fn fileName(label: []const u8, buffer: *[80]u8) ?[]const u8 {
    if (!@import("manifest.zig").validIdentifier(label, 64)) return null;
    var lower: [64]u8 = undefined;
    return std.fmt.bufPrint(buffer, "window-{s}.json", .{std.ascii.lowerString(&lower, label)}) catch unreachable;
}

pub fn load(dir: Io.Dir, io: Io, label: []const u8) ?State {
    var name: [80]u8 = undefined;
    var bytes: [256]u8 = undefined;
    const data = dir.readFile(io, fileName(label, &name) orelse return null, &bytes) catch return null;
    if (data.len == bytes.len) return null;
    const parsed = std.json.parseFromSlice(State, std.heap.page_allocator, data, .{}) catch return null;
    defer parsed.deinit();
    return if (parsed.value.valid()) parsed.value else null;
}

pub fn save(dir: Io.Dir, io: Io, label: []const u8, state: State) !void {
    var name: [80]u8 = undefined;
    if (!state.valid()) return error.InvalidState;
    const path = fileName(label, &name) orelse return error.InvalidLabel;
    var output: [255]u8 = undefined;
    var writer = Io.Writer.fixed(&output);
    try std.json.Stringify.value(state, .{}, &writer);
    var file = try dir.createFileAtomic(io, path, .{ .replace = true });
    defer file.deinit(io);
    try file.file.writeStreamingAll(io, writer.buffered());
    try file.file.sync(io);
    try file.replace(io);
}
