const std = @import("std");
const storage = @import("portico_desktop").testing.windowState;

test "window state is label scoped and malformed or overflowing records are ignored" {
    const io = std.testing.io;
    var tmp = std.testing.tmpDir(.{});
    defer tmp.cleanup();
    const state: storage.State = .{ .left = -350, .top = 110, .right = 650, .bottom = 850, .maximized = true };
    try storage.save(tmp.dir, io, "Details", state);
    try std.testing.expectEqual(state, storage.load(tmp.dir, io, "details").?);
    try std.testing.expect(storage.load(tmp.dir, io, "main") == null);
    try std.testing.expectError(error.InvalidLabel, storage.save(tmp.dir, io, "../details", state));
    for ([_][]const u8{
        "{\"version\":1,",
        "{\"version\":2,\"left\":0,\"top\":0,\"right\":1000,\"bottom\":900,\"maximized\":true}",
        "{\"version\":1,\"left\":-2147483648,\"top\":0,\"right\":2147483647,\"bottom\":900,\"maximized\":true}",
    }) |data| {
        try tmp.dir.writeFile(io, .{ .sub_path = "window-details.json", .data = data });
        try std.testing.expect(storage.load(tmp.dir, io, "details") == null);
    }
    try storage.save(tmp.dir, io, "details", state);
    try std.testing.expectEqual(state, storage.load(tmp.dir, io, "details").?);
}
