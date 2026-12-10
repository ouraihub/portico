const std = @import("std");
const builtin = @import("builtin");
const desktop = @import("portico_desktop");
const testing = std.testing;

test "native data paths reject unsafe IDs; Windows rejects a file blocking a cache directory" {
    const paths = desktop.Paths;
    const a = testing.allocator;
    const io = testing.io;
    if (!desktop.testing.nativeServices) {
        try testing.expectError(error.UnsupportedPlatform, paths.appData(a, io, "org.portico.tests"));
        return;
    }
    try testing.expectError(error.PlatformFailure, paths.appData(a, io, "a/b"));
    try testing.expectError(error.PlatformFailure, paths.appData(a, io, "a\\b"));
    if (builtin.os.tag != .windows) return;
    var random: [8]u8 = undefined;
    try io.randomSecure(&random);
    const id = try std.fmt.allocPrint(a, "org.portico.path-test-{x}", .{&random});
    defer a.free(id);
    const root = try paths.appData(a, io, id);
    defer a.free(root);
    defer std.Io.Dir.cwd().deleteTree(io, root) catch {};
    var dir = try std.Io.Dir.openDirAbsolute(io, root, .{});
    defer dir.close(io);
    const file = try dir.createFile(io, "cache", .{ .exclusive = true });
    file.close(io);
    try testing.expectError(error.PlatformFailure, paths.cache(a, io, id));
}

extern "c" fn setenv([*:0]const u8, [*:0]const u8, c_int) c_int;
extern "c" fn unsetenv([*:0]const u8) c_int;

test "Linux uses absolute XDG roots and ignores empty or relative overrides" {
    if (!desktop.testing.linuxEnabled) return error.SkipZigTest;
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    const a = arena.allocator();
    const io = testing.io;
    const id = "org.portico.tests";
    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    var root_buffer: [std.Io.Dir.max_path_bytes]u8 = undefined;
    const len = try tmp.dir.realPath(io, &root_buffer);
    const root = try a.dupeSentinel(u8, root_buffer[0..len], 0);
    const data_root = try a.dupeSentinel(u8, try std.fs.path.join(a, &.{ root, "custom-data" }), 0);

    const names = [_][*:0]const u8{ "HOME", "XDG_DATA_HOME", "XDG_CACHE_HOME", "XDG_STATE_HOME" };
    const overrides = [_][*:0]const u8{ root.ptr, data_root.ptr, "relative-cache", "" };
    var backup: [names.len]?[:0]u8 = @splat(null);
    for (names, &backup) |name, *value| {
        if (std.c.getenv(name)) |previous| value.* = try a.dupeSentinel(u8, std.mem.span(previous), 0);
    }
    defer for (names, backup) |name, value| {
        const result = if (value) |s| setenv(name, s.ptr, 1) else unsetenv(name);
        if (result != 0) @panic("failed to restore test environment");
    };
    for (names, overrides) |name, value| try testing.expectEqual(0, setenv(name, value, 1));

    const paths = desktop.Paths;
    const cases = .{
        .{ paths.appData, "custom-data/" ++ id },
        .{ paths.cache, ".cache/" ++ id },
        .{ paths.logs, ".local/state/" ++ id ++ "/logs" },
        .{ paths.webviewData, "custom-data/" ++ id ++ "/webview" },
    };
    inline for (cases) |case| {
        const path = try case[0](a, io, id);
        const expected = try std.fs.path.join(a, &.{ root, case[1] });
        try testing.expectEqualStrings(expected, path);
        const dir = try std.Io.Dir.openDirAbsolute(io, path, .{});
        dir.close(io);
    }
    const logs = ".local/state/" ++ id ++ "/logs";
    try tmp.dir.deleteTree(io, logs);
    const file = try tmp.dir.createFile(io, logs, .{ .exclusive = true });
    file.close(io);
    const service = desktop.Services.init(.{ .paths = true }).paths;
    try testing.expectError(error.PlatformFailure, service.resolve(a, io, id, .logs));

    for (names[2..]) |name| try testing.expectEqual(0, setenv(name, root.ptr, 1));
    const cache = try service.resolve(a, io, id, .cache);
    try testing.expectEqualStrings(try std.fs.path.join(a, &.{ root, id }), cache);
    const overridden_logs = try service.resolve(a, io, id, .logs);
    try testing.expectEqualStrings(try std.fs.path.join(a, &.{ root, id, "logs" }), overridden_logs);

    try testing.expectEqual(0, unsetenv("XDG_DATA_HOME"));
    try testing.expectEqual(0, setenv("HOME", "relative-home", 1));
    try testing.expectError(error.PlatformFailure, paths.appData(a, io, id));
}
