const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const desktop_enabled = b.option(bool, "desktop", "Test the optional desktop module") orelse false;
    const portico = b.dependency("portico", .{
        .target = target,
        .optimize = optimize,
        .desktop = desktop_enabled,
    });
    if (portico.builder.modules.contains("portico_desktop") != desktop_enabled) {
        @panic("Portico desktop module registration does not match opt-in");
    }
    const module = b.createModule(.{
        .root_source_file = b.path("api_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    module.addImport("portico", portico.module("portico"));
    const tests = b.addTest(.{ .root_module = module });
    const test_step = b.step("test", "Exercise the imported package modules");
    test_step.dependOn(&b.addRunArtifact(tests).step);

    if (desktop_enabled) {
        const desktop_module = b.createModule(.{
            .root_source_file = b.path("desktop_test.zig"),
            .target = target,
            .optimize = optimize,
        });
        desktop_module.addImport("portico_desktop", portico.module("portico_desktop"));
        const desktop_tests = b.addTest(.{ .root_module = desktop_module });
        test_step.dependOn(&b.addRunArtifact(desktop_tests).step);
        b.step("desktop-compile", "Compile the desktop consumer without running it")
            .dependOn(&desktop_tests.step);
    }
}
