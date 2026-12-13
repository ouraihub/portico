// expect-error: unsupported bean init parameter
const std = @import("std");
const di = @import("di");

const Config = struct {};
const Bad = struct {
    pub fn init(x: u32) Bad {
        _ = x;
        return .{};
    }
};

pub fn main(init: std.process.Init) void {
    const C = di.Container(&.{Bad}, Config);
    var c: C = undefined;
    c.init(init.gpa, init.io, di.Logger.init(init.io, .debug), &Config{}) catch {};
}
