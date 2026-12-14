const std = @import("std");
const builtin = @import("builtin");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const run_step = b.step("run", "Open the desktop example (Linux requires pkg-config, gtk+-3.0 and webkit2gtk-4.1)");
    const linux = target.result.os.tag == .linux;
    if ((!linux and target.result.os.tag != .windows) or target.result.cpu.arch != .x86_64) {
        const fail = b.addFail("The desktop example requires Windows x64 (WebView2) or Linux x64 (WebKitGTK)");
        run_step.dependOn(&fail.step);
        b.getInstallStep().dependOn(&fail.step);
        return;
    }
    const sdk = b.option([]const u8, "webview2-sdk", "Absolute path to the pinned WebView2 SDK (Windows only)");
    if (!linux and sdk == null) {
        const fail = b.addFail("Supply -Dwebview2-sdk=<absolute path to the extracted WebView2 SDK>");
        run_step.dependOn(&fail.step);
        b.getInstallStep().dependOn(&fail.step);
        return;
    }
    const dep = b.dependency("portico", .{
        .target = target,
        .optimize = optimize,
        .desktop = true,
        .webkitgtk = linux,
        .@"webview2-sdk" = if (linux) null else sdk,
    });
    const portico = dep.module("portico");
    const desktop = dep.module("portico_desktop");
    const app = b.createModule(.{
        .root_source_file = b.path("src/app.zig"),
        .target = target,
        .optimize = optimize,
    });
    app.addImport("portico", portico);
    app.addImport("portico_desktop", desktop);
    const asset_tests = b.createModule(.{
        .root_source_file = b.path("tests/assets.zig"),
        .target = target,
        .optimize = optimize,
    });
    asset_tests.addImport("app", app);
    asset_tests.addImport("portico", portico);
    b.step("test", "Verify the embedded HTTP routes")
        .dependOn(&b.addRunArtifact(b.addTest(.{ .root_module = asset_tests })).step);
    const root = b.createModule(.{
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });
    root.addImport("portico_desktop", desktop);
    root.addImport("app", app);
    const options = b.addOptions();
    const dev = b.option(bool, "dev-frontend", "Enable the isolated Vite frontend in a Debug build") orelse false;
    options.addOption(bool, "dev_frontend", dev and optimize == .debug);
    root.addOptions("example_options", options);
    const exe = b.addExecutable(.{ .name = "portico-desktop-example", .root_module = root });
    if (!linux) exe.subsystem = .windows;
    b.installArtifact(exe);
    if (linux) {
        const id = "org.portico.desktop-example";
        b.installFile("packaging/" ++ id ++ ".desktop", "share/applications/" ++ id ++ ".desktop");
        b.installFile("packaging/" ++ id ++ ".svg", "share/icons/hicolor/scalable/apps/" ++ id ++ ".svg");
        if (builtin.os.tag != .linux or builtin.cpu.arch != .x86_64) {
            run_step.dependOn(&b.addFail("Run the WebKitGTK example on Linux x64").step);
            return;
        }
        const run = b.addRunArtifact(exe);
        run.addPassthruArgs();
        run_step.dependOn(&run.step);
        return;
    }
    const loader = dep.namedLazyPath("webview2-loader");
    b.getInstallStep().dependOn(&b.addInstallBinFile(loader, "WebView2Loader.dll").step);
    const sdk_root: std.Build.LazyPath = .{ .cwd_relative = sdk.? };
    b.getInstallStep().dependOn(&b.addInstallBinFile(
        sdk_root.path(b, "LICENSE.txt"),
        "WebView2-LICENSE.txt",
    ).step);
    if (builtin.os.tag != .windows) {
        run_step.dependOn(&b.addFail("Run this example on Windows x64").step);
        return;
    }
    const stage = b.addWriteFiles();
    const staged_exe = stage.addCopyFile(exe.getEmittedBin(), "portico-desktop-example.exe");
    _ = stage.addCopyFile(loader, "WebView2Loader.dll");
    const run = b.addRunFile(staged_exe);
    run.addPassthruArgs();
    run_step.dependOn(&run.step);
}
