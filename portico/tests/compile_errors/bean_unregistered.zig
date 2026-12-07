// expect-error: unknown bean dependency
const std = @import("std");
const di = @import("di");

const Config = struct {};
const Repo = struct {};
const Service = struct {
    repo: *Repo,
    pub fn init(repo: *Repo) Service {
        return .{ .repo = repo };
    }
};

pub fn main() void {
    // Repo 未注册
    const C = di.Container(&.{Service}, Config);
    var c: C = undefined;
    c.init(std.heap.page_allocator, &Config{}) catch {};
}
