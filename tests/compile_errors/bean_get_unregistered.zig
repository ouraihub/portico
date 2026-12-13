// expect-error: bean not registered
const std = @import("std");
const di = @import("di");

const Config = struct {};
const A = struct {};
const Missing = struct {};

pub fn main(init: std.process.Init) void {
    const C = di.Container(&.{A}, Config);
    var c: C = undefined;
    c.init(init.gpa, init.io, di.Logger.init(init.io, .debug), &Config{}) catch {};
    _ = c.get(Missing);
}
