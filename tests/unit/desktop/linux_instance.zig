const std = @import("std");
const desktop = @import("portico_desktop");
const linux = std.os.linux;
const Instance = desktop.testing.linuxInstance;
const protocol = desktop.testing.instanceProtocol;
const expect = std.testing.expect;
const allocator = std.testing.failing_allocator; // Instance does not need heap storage.

fn receive(instance: *Instance, buffer: *[protocol.max_frame]u8) !Instance.Request {
    // Match the runtime's coarse UI pump; this must not depend on a busy loop.
    for (0..40) |_| {
        if (instance.take(buffer)) |request| return request;
        _ = linux.nanosleep(&.{ .sec = 0, .nsec = 50 * std.time.ns_per_ms }, null);
    }
    return error.MissingHandoff;
}

fn runOwner(app_id: []const u8, ready: linux.fd_t) !void {
    var instance = try Instance.acquire(allocator, app_id);
    try expect(instance.isOwner());
    try expect(linux.write(ready, "1", 1) == 1);
    // Let the launcher contend before the listener exists.
    _ = linux.nanosleep(&.{ .sec = 0, .nsec = 50 * std.time.ns_per_ms }, null);
    try instance.listen();
    var buffer: [protocol.max_frame]u8 = undefined;
    try expect(try receive(&instance, &buffer) == .activate);
    switch (try receive(&instance, &buffer)) {
        .open_deep_link => |path| try std.testing.expectEqualStrings("/workbench/details", path),
        else => return error.WrongRequest,
    }
    switch (try receive(&instance, &buffer)) {
        .new_window => |label| try std.testing.expectEqualStrings("details", label),
        else => return error.WrongRequest,
    }
    // Deliberately skip deinit: the next owner must recover the stale socket.
}

test "Linux instance hands off across processes and recovers after an unclean owner exit" {
    if (!desktop.testing.linuxEnabled) return error.SkipZigTest;
    var salt: [8]u8 = undefined;
    try expect(linux.getrandom(&salt, salt.len, 0) == salt.len);
    var id_buffer: [80]u8 = undefined;
    const id = try std.mem.print(&id_buffer, "Portico.Instance.Test.{s}", .{&std.fmt.bytesToHex(salt, .lower)});
    var ready: [2]linux.fd_t = undefined;
    try expect(linux.pipe2(&ready, .{ .CLOEXEC = true }) == 0);
    defer _ = linux.close(ready[0]);
    defer _ = linux.close(ready[1]);
    const child = linux.fork();
    if (child == 0) {
        _ = linux.close(ready[0]);
        runOwner(id, ready[1]) catch |err| {
            std.debug.print("instance owner: {s}\n", .{@errorName(err)});
            linux.exit_group(1);
        };
        linux.exit_group(0);
    }
    try expect(linux.errno(child) == .SUCCESS);
    const pid: linux.pid_t = @intCast(child);
    var reaped = false;
    defer if (!reaped) {
        _ = linux.kill(pid, .KILL);
        var status: i32 = undefined;
        while (linux.errno(linux.waitpid(pid, &status, 0)) == .INTR) {}
    };
    var poll = [_]linux.pollfd{.{ .fd = ready[0], .events = linux.POLL.IN, .revents = 0 }};
    try expect(linux.poll(&poll, poll.len, 2_000) == 1 and poll[0].revents & linux.POLL.IN != 0);

    var lower: [80]u8 = undefined;
    const same_id = std.ascii.lowerString(&lower, id);
    var launcher = try Instance.acquire(allocator, same_id);
    defer launcher.deinit();
    try expect(!launcher.isOwner());
    try std.testing.expectError(error.PlatformFailure, launcher.listen());
    try expect(launcher.activateExisting());
    try launcher.send(.{ .open_deep_link = "/workbench/details" });
    try launcher.send(.{ .new_window = "details" });

    var status: i32 = undefined;
    while (true) {
        const waited = linux.waitpid(pid, &status, 0);
        if (linux.errno(waited) == .INTR) continue;
        try expect(waited == child);
        reaped = true;
        break;
    }
    try std.testing.expectEqual(@as(i32, 0), status);
    var replacement = try Instance.acquire(allocator, id);
    defer replacement.deinit();
    try expect(replacement.isOwner());
    try replacement.listen();
    // Safe only because this test's randomized app ID is never shared elsewhere.
    _ = linux.unlinkat(replacement.dir, &replacement.key, 0);
}
