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

pub fn main() void {
    const C = di.Container(&.{Bad}, Config);
    var c: C = undefined;
    c.init(std.heap.page_allocator, &Config{}) catch {};
}
