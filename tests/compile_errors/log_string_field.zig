// expect-error: log field type not loggable
const std = @import("std");
const log = @import("log");

pub fn main(init: std.process.Init) void {
    const logger = log.Logger.init(init.io, .info);
    const user_input: []const u8 = "secret";
    logger.info("http.request.done", .{ .path = user_input });
}
