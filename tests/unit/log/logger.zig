const std = @import("std");
const testing = std.testing;
const log_mod = @import("log");
const sink_mod = log_mod;
const types = log_mod;
const Logger = log_mod.Logger;
test "logger without sink emits nothing" {
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var log = Logger.init(threaded.io(), .debug);
    log.info("test.object.action", .{ .value = 1 });
}

test "logger writes fields and filters levels" {
    var cap = sink_mod.CapturingSink.init(testing.allocator);
    defer cap.deinit();
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    var log = Logger.init(threaded.io(), .warn).withSink(cap.sink());
    log.info("http.request.done", .{ .status = 200 });
    try testing.expectEqual(@as(usize, 0), cap.text().len);
    log.warn("http.request.done", .{ .status = 404 });
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"status\":404") != null);
}

test "trace and Safe values are written" {
    var cap = sink_mod.CapturingSink.init(testing.allocator);
    defer cap.deinit();
    var threaded: std.Io.Threaded = .init(testing.allocator, .{});
    defer threaded.deinit();
    const trace = types.TraceId.random(threaded.io());
    var log = Logger.init(threaded.io(), .info).withSink(cap.sink()).withTrace(trace);
    const text = "dev\"\\\n";
    log.info("app.config.loaded", .{ .profile = types.Safe.init(text) });
    const row = try std.json.parseFromSlice(std.json.Value, testing.allocator, cap.text(), .{});
    defer row.deinit();
    try testing.expectEqualStrings(text, row.value.object.get("profile").?.string);
    try testing.expectEqualSlices(u8, &trace.bytes, &types.TraceId.parse(row.value.object.get("trace").?.string).?.bytes);
}

test "live level affects an existing trace-bound logger" {
    var cap = sink_mod.CapturingSink.init(testing.allocator);
    defer cap.deinit();
    var control = log_mod.LevelControl.init(.info);
    const log = Logger.init(testing.io, .info).withSink(cap.sink()).withLevelControl(&control).withTrace(types.TraceId.random(testing.io));
    log.debug("query.sync.stage", .{});
    try testing.expectEqual(0, cap.text().len);
    control.set(.debug);
    log.debug("query.sync.stage", .{});
    control.set(.err);
    log.info("query.sync.started", .{});
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"trace\":") != null);
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"unix_ms\":") != null);
    try testing.expect(std.mem.indexOf(u8, cap.text(), "query.sync.started") == null);
}
