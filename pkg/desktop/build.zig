//! Opt-in desktop verification steps for the Portico source repository.
const std = @import("std");

pub fn addUnitTests(b: *std.Build, test_step: *std.Build.Step, desktop: *std.Build.Module) void {
    const module = b.createModule(.{
        .root_source_file = b.path("tests/unit/desktop/manifest.zig"),
        .target = desktop.resolved_target.?,
        .optimize = desktop.optimize.?,
    });
    module.addImport("portico_desktop", desktop);
    const run = b.addRunArtifact(b.addTest(.{ .root_module = module }));
    test_step.dependOn(&run.step);
    b.step("test-desktop", "Run platform-neutral desktop tests").dependOn(&run.step);
}

pub fn addWindowSmoke(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
) void {
    if (target.result.os.tag != .windows or target.result.cpu.arch != .x86_64) return;

    const window = b.createModule(.{
        .root_source_file = b.path("pkg/desktop/src/host/windows/window.zig"),
        .target = target,
        .optimize = optimize,
    });
    for ([_][]const u8{ "options", "error" }) |name| {
        window.addImport(b.fmt("desktop_{s}", .{name}), b.createModule(.{
            .root_source_file = b.path(b.fmt("pkg/desktop/src/{s}.zig", .{name})),
            .target = target,
            .optimize = optimize,
        }));
    }
    window.linkSystemLibrary("user32", .{});
    window.linkSystemLibrary("ole32", .{});

    const smoke = b.addExecutable(.{
        .name = "portico-window-smoke",
        .root_module = b.createModule(.{
            .root_source_file = b.path("tests/integration/desktop/window_smoke.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    smoke.root_module.addImport("desktop_window", window);
    smoke.subsystem = .windows;
    b.step("desktop-window-smoke", "Install the interactive Windows desktop smoke executable")
        .dependOn(&b.addInstallArtifact(smoke, .{}).step);
}
