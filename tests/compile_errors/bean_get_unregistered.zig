// expect-error: bean not registered
const std = @import("std");
const di = @import("di");

const Config = struct {};
const A = struct {};
const Missing = struct {};

pub fn main() void {
    const C = di.Container(&.{A}, Config);
    var c: C = undefined;
    c.init(std.heap.page_allocator, &Config{}) catch {};
    _ = c.get(Missing);
}
