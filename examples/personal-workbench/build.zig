const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const portico = b.dependency("portico", .{ .target = target, .optimize = optimize }).module("portico");
    const root = b.createModule(.{
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });
    root.addImport("portico", portico);
    const example = b.addExecutable(.{ .name = "personal-workbench", .root_module = root });
    b.installArtifact(example);
    b.step("run", "Run the personal workbench").dependOn(&b.addRunArtifact(example).step);
}
