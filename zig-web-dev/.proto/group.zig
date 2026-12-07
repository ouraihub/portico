const std = @import("std");
const Io = std.Io;

test "Io.Group concurrent + await" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var counter: std.atomic.Value(u32) = .init(0);
    var group: Io.Group = .init;
    for (0..4) |_| {
        try group.concurrent(io, struct {
            fn run(c: *std.atomic.Value(u32)) void {
                _ = c.fetchAdd(1, .monotonic);
            }
        }.run, .{&counter});
    }
    try group.await(io);
    try std.testing.expectEqual(@as(u32, 4), counter.load(.monotonic));
}

test "Io.Group cancel" {
    var threaded: Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var group: Io.Group = .init;
    try group.concurrent(io, struct {
        fn run(i: Io) void {
            i.sleep(std.Io.Duration.fromMilliseconds(5000), .awake) catch {};
        }
    }.run, .{io});
    group.cancel(io);
}
