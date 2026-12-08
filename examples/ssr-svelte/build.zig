const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const dep = b.dependency("portico", .{ .target = target, .optimize = optimize });
    const portico = dep.module("portico");
    const gallery_chunks = b.createModule(.{ .root_source_file = b.path("src/assets/chunks.zig") });

    const app = b.createModule(.{
        .root_source_file = b.path("src/app.zig"),
        .target = target,
        .optimize = optimize,
    });
    app.addImport("portico", portico);
    app.addImport("gallery_chunks", gallery_chunks);

    const exe = b.addExecutable(.{
        .name = "ssr-svelte",
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/main.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    exe.root_module.addImport("app", app);
    exe.root_module.addImport("portico", portico);
    b.installArtifact(exe);
    b.step("run", "Run the SSR + Svelte example").dependOn(&b.addRunArtifact(exe).step);

    const test_mod = b.createModule(.{
        .root_source_file = b.path("tests/app_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    test_mod.addImport("portico", portico);
    test_mod.addImport("app", app);
    test_mod.addImport("gallery_chunks", gallery_chunks);
    const tests = b.addTest(.{ .root_module = test_mod });
    b.step("test", "Test SSR GET, POST redirect, and JSON sibling").dependOn(&b.addRunArtifact(tests).step);
}
