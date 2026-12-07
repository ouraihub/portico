const std = @import("std");
const web = @import("web");
pub fn main(init: std.process.Init) !void {
    var buf: [128]u8 = undefined;
    const s = try std.fmt.bufPrint(&buf, "answer={d}\n", .{web.answer});
    try std.Io.File.stdout().writeStreamingAll(init.io, s);
}
