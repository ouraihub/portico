//! Native desktop build configuration and optional verification steps.
const std = @import("std");

pub fn configureWindows(b: *std.Build, desktop: *std.Build.Module, webview2_sdk: ?[]const u8) void {
    const target = desktop.resolved_target.?.result;
    if (target.os.tag != .windows or target.cpu.arch != .x86_64) return;
    const native = "pkg/desktop/src/host/windows";
    desktop.addCSourceFile(.{
        .file = b.path(native ++ "/dialogs.cpp"),
        .flags = &.{"-std=c++20"},
    });
    desktop.link_libcpp = true;
    desktop.linkSystemLibrary("user32", .{});
    desktop.linkSystemLibrary("ole32", .{});
    desktop.linkSystemLibrary("shell32", .{});
    desktop.linkSystemLibrary("uuid", .{});

    const sdk = webview2_sdk orelse return;
    const sdk_root: std.Build.LazyPath = .{ .cwd_relative = sdk };
    desktop.addIncludePath(b.path(native));
    desktop.addIncludePath(sdk_root.path(b, "build/native/include"));
    desktop.addCSourceFile(.{
        .file = b.path(native ++ "/webview2.cpp"),
        .flags = &.{"-std=c++20"},
    });
    desktop.addCSourceFile(.{
        .file = b.path(native ++ "/loopback_http.cpp"),
        .flags = &.{"-std=c++20"},
    });
    desktop.linkSystemLibrary("winhttp", .{});
    desktop.linkSystemLibrary("bcrypt", .{});
    b.addNamedLazyPath(
        "webview2-loader",
        sdk_root.path(b, "runtimes/win-x64/native/WebView2Loader.dll"),
    );
}

pub fn configureLinux(b: *std.Build, desktop: *std.Build.Module, enabled: bool) void {
    const options = b.addOptions();
    const target = desktop.resolved_target.?.result;
    const linux = enabled and target.os.tag == .linux and target.cpu.arch == .x86_64;
    options.addOption(bool, "webkitgtk", linux);
    desktop.addOptions("desktop_build_options", options);
    if (!linux) return;
    b.graph.poisonCache();
    const pkg_config = std.zig.PkgConfig.exe(&b.graph.environ_map);
    switch (b.runFallible(&.{ pkg_config, "--exists", "webkit2gtk-4.1", "gtk+-3.0" }, .{})) {
        .success => {},
        else => std.process.fatal("Linux desktop requires pkg-config and the GTK 3 / WebKitGTK 4.1 development packages. On Ubuntu: apt install pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev", .{}),
    }
    desktop.link_libc = true;
    // Ubuntu's GTK metadata includes -Wl,--export-dynamic, which Zig's strict
    // pkg-config mode rejects. This host does not need executable exports.
    desktop.linkSystemLibrary("webkit2gtk-4.1", .{ .use_pkg_config = .yes });
    desktop.linkSystemLibrary("gtk+-3.0", .{ .use_pkg_config = .yes });
    desktop.addCSourceFiles(.{ .root = b.path("pkg/desktop/src/host/linux"), .files = &.{ "webview.c", "services.c" } });
}

pub fn addUnitTests(
    b: *std.Build,
    test_step: *std.Build.Step,
    desktop: *std.Build.Module,
    portico: *std.Build.Module,
) void {
    const step = b.step("test-desktop", "Run platform-neutral desktop tests");
    for ([_][]const u8{ "manifest", "security", "bridge_protocol", "paths", "runtime", "services", "instance_request", "window_state", "linux_instance" }) |suite| {
        const module = b.createModule(.{
            .root_source_file = b.path(b.fmt("tests/unit/desktop/{s}.zig", .{suite})),
            .target = desktop.resolved_target.?,
            .optimize = desktop.optimize.?,
        });
        module.addImport("portico_desktop", desktop);
        module.addImport("portico", portico);
        const run = b.addRunArtifact(b.addTest(.{ .root_module = module }));
        test_step.dependOn(&run.step);
        step.dependOn(&run.step);
    }
}

pub fn addWindowSmoke(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
) void {
    if (target.result.os.tag != .windows or target.result.cpu.arch != .x86_64) return;

    const window = b.createModule(.{
        .root_source_file = b.path("pkg/desktop/src/window_test.zig"),
        .target = target,
        .optimize = optimize,
    });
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
