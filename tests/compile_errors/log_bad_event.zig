// expect-error: event name must be <module>.<object>.<action>
const std = @import("std");
const log = @import("log");

pub fn main(init: std.process.Init) void {
    const logger = log.Logger.init(init.io, .info);
    logger.info("request_done", .{ .status = 200 });
}
