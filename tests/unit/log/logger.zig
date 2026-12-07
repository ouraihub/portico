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
    log.info("app.config.loaded", .{ .profile = types.Safe.init("dev") });
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"trace\":") != null);
    try testing.expect(std.mem.indexOf(u8, cap.text(), "\"profile\":\"dev\"") != null);
}
