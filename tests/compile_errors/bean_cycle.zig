// expect-error: circular bean dependency
const std = @import("std");
const di = @import("di");

const Config = struct {};

const A = struct {
    b: *B,
    pub fn init(b: *B) A {
        return .{ .b = b };
    }
};

const B = struct {
    a: *A,
    pub fn init(a: *A) B {
        return .{ .a = a };
    }
};

pub fn main(init: std.process.Init) void {
    const C = di.Container(&.{ A, B }, Config);
    var c: C = undefined;
    c.init(init.gpa, init.io, di.Logger.init(init.io, .debug), &Config{}) catch {};
}
