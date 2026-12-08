const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const portico = b.dependency("portico", .{ .target = target, .optimize = optimize });
    const module = b.createModule(.{
        .root_source_file = b.path("api_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    module.addImport("portico", portico.module("portico"));
    const tests = b.addTest(.{ .root_module = module });
    b.step("test", "Send an HTTP request through the imported module")
        .dependOn(&b.addRunArtifact(tests).step);
}
