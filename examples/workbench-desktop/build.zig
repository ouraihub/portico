const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const run_step = b.step("run", "Run the personal workbench");
    if (target.result.os.tag != .windows or target.result.cpu.arch != .x86_64) {
        const fail = b.addFail("The personal workbench requires Windows x64 and WebView2 Evergreen");
        b.getInstallStep().dependOn(&fail.step);
        run_step.dependOn(&fail.step);
        return;
    }
    const sdk = b.option([]const u8, "webview2-sdk", "Absolute path to WebView2 SDK 1.0.4370.26") orelse sdk: {
        const cwd = std.process.currentPathAlloc(b.graph.io, b.allocator) catch std.process.fatal("Cannot resolve default WebView2 SDK path", .{});
        break :sdk b.pathResolve(&.{ cwd, b.root.toString(b.allocator) catch @panic("OOM"), "../../../t00-portico-bridge-fixture/sdk" });
    };
    if (!std.fs.path.isAbsolute(sdk)) std.process.fatal("-Dwebview2-sdk requires an absolute path", .{});
    const sdk_root: std.Build.LazyPath = .{ .cwd_relative = sdk };
    const dep = b.dependency("portico", .{
        .target = target,
        .optimize = optimize,
        .desktop = true,
        .sql = true,
        .@"webview2-sdk" = sdk,
    });
    const acceptance = b.option(bool, "acceptance", "Enable isolated desktop and headless acceptance fixtures") orelse false;
    const options = b.addOptions();
    options.addOption(bool, "acceptance", acceptance);
    const root = b.createModule(.{
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });
    root.addImport("portico", dep.module("portico"));
    root.addImport("portico_desktop", dep.module("portico_desktop"));
    root.addOptions("workbench_options", options);
    const sql = dep.module("portico_sql");
    root.addImport("sql", sql);
    const sqlite = b.addTranslateC(.{ .root_source_file = b.path("vendor/sqlite/sqlite3.h"), .target = target, .optimize = optimize });
    const sqlite3 = sqlite.createModule();
    sql.addImport("sqlite3", sqlite3);
    sql.addCSourceFile(.{ .file = b.path("vendor/sqlite/sqlite3.c"), .flags = &.{ "-DSQLITE_OMIT_LOAD_EXTENSION", "-DSQLITE_DQS=0" } });

    const tests = b.step("test", "Run isolated schema and tunnel startup tests");
    inline for (.{ .{ "schema", "src/dao/schema.zig" }, .{ "tunnel", "src/tunnel.zig" } }) |suite| {
        const subject = b.createModule(.{
            .root_source_file = b.path(suite[1]),
            .target = target,
            .optimize = optimize,
        });
        subject.addImport("portico", dep.module("portico"));
        subject.addImport("sql", sql);
        const checks = b.createModule(.{
            .root_source_file = b.path("tests/" ++ suite[0] ++ "_test.zig"),
            .target = target,
            .optimize = optimize,
        });
        checks.addImport(suite[0], subject);
        checks.addImport("sql", sql);
        checks.addImport("portico", dep.module("portico"));
        tests.dependOn(&b.addRunArtifact(b.addTest(.{ .root_module = checks })).step);
    }

    const exe = b.addExecutable(.{ .name = "workbench-desktop", .root_module = root });
    exe.subsystem = if (acceptance) .console else .windows;
    b.installArtifact(exe);
    const loader = dep.namedLazyPath("webview2-loader");
    b.getInstallStep().dependOn(&b.addInstallBinFile(loader, "WebView2Loader.dll").step);
    b.getInstallStep().dependOn(&b.addInstallBinFile(sdk_root.path(b, "LICENSE.txt"), "WebView2-LICENSE.txt").step);

    const run = b.addRunFile(b.graph.path(.install_bin, "workbench-desktop.exe"));
    run.step.dependOn(b.getInstallStep());
    run.addPassthruArgs();
    run_step.dependOn(&run.step);
}
