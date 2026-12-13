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

pub fn main(init: std.process.Init) void {
    // Repo 未注册
    const C = di.Container(&.{Service}, Config);
    var c: C = undefined;
    c.init(init.gpa, init.io, di.Logger.init(init.io, .debug), &Config{}) catch {};
}
