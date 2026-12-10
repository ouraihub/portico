const std = @import("std");
const testing = std.testing;
const log = @import("log");
const CapturingSink = log.CapturingSink;

test "capturing sink records lines" {
    var cap = CapturingSink.init(testing.allocator);
    defer cap.deinit();
    cap.sink().write("hello");
    try testing.expectEqualStrings("hello\n", cap.text());
}

test "rotating file sink appends to an existing file" {
    const io = testing.io;
    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();
    try tmp.dir.writeFile(io, .{ .sub_path = "app.log", .data = "old\n" });

    var backup_buf: [64]u8 = undefined;
    var sink = try log.RotatingFileSink.init(io, tmp.dir, "app.log", &backup_buf, 64);
    defer sink.deinit();
    sink.sink().write("new");

    var buf: [64]u8 = undefined;
    try testing.expectEqualStrings("old\nnew\n", try tmp.dir.readFile(io, "app.log", &buf));
}

test "rotating file sink rotates only after exceeding the size limit" {
    const io = testing.io;
    var tmp = testing.tmpDir(.{});
    defer tmp.cleanup();

    var backup_buf: [64]u8 = undefined;
    var sink = try log.RotatingFileSink.init(io, tmp.dir, "app.log", &backup_buf, 8);
    defer sink.deinit();
    sink.sink().write("one");
    sink.sink().write("two");
    var buf: [64]u8 = undefined;
    try testing.expectEqualStrings("one\ntwo\n", try tmp.dir.readFile(io, "app.log", &buf));

    sink.sink().write("three");
    try testing.expectEqualStrings("three\n", try tmp.dir.readFile(io, "app.log", &buf));
    try testing.expectEqualStrings("one\ntwo\n", try tmp.dir.readFile(io, "app.log.1", &buf));
    try testing.expectEqualStrings("one\ntwo\nthree\n", try sink.readRecent(&buf));
    try testing.expectEqualStrings("two\nthree\n", try sink.readRecent(buf[0..10]));
    try testing.expectEqualStrings("three\n", try sink.readRecent(buf[0..9]));
    try testing.expectEqualStrings("", try sink.readRecent(buf[0..5]));
}
