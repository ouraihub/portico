const std = @import("std");

/// 测试里构造 process.Init：Args.vector 在 Windows 是 WTF-16，别处是 [*:0]const u8。
fn testArgs(comptime n: usize) std.process.Args {
    const builtin = @import("builtin");
    if (builtin.os.tag == .windows) {
        const V = struct {
            var buf: [n]u16 = @splat(0);
        };
        return .{ .vector = &V.buf };
    } else {
        const V = struct {
            var buf: [n][*:0]const u8 = @splat("");
        };
        return .{ .vector = &V.buf };
    }
}

test "process.Init can be constructed in tests" {
    var threaded: std.Io.Threaded = .init(std.testing.allocator, .{});
    defer threaded.deinit();
    const io = threaded.io();

    var environ_map = std.process.Environ.Map.init(std.testing.allocator);
    defer environ_map.deinit();
    var arena: std.heap.ArenaAllocator = .init(std.testing.allocator);
    defer arena.deinit();

    const init: std.process.Init = .{
        .gpa = std.testing.allocator,
        .arena = &arena,
        .io = io,
        .environ_map = &environ_map,
        .preopens = .empty,
        .minimal = .{
            .environ = std.process.Environ.empty,
            .args = testArgs(1),
        },
    };

    try std.testing.expect(init.gpa.ptr == std.testing.allocator.ptr);
}
