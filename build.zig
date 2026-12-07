const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});

    // --- 分层模块 -----------------------------------------------------------
    // 依赖方向：app → server → base → std。低层不导入高层，
    // 由这里的 imports 声明强制：模块只能 import 已声明的依赖。

    const base = b.addModule("base", .{
        .root_source_file = b.path("pkg/base/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const log = b.addModule("log", .{
        .root_source_file = b.path("pkg/log/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const config = b.addModule("config", .{
        .root_source_file = b.path("pkg/config/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const response = b.addModule("response", .{
        .root_source_file = b.path("pkg/response/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const extract = b.addModule("extract", .{
        .root_source_file = b.path("pkg/extract/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    extract.addImport("base", base);
    extract.addImport("response", response);

    const middleware = b.addModule("middleware", .{
        .root_source_file = b.path("pkg/middleware/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    middleware.addImport("base", base);
    middleware.addImport("extract", extract);
    middleware.addImport("response", response);

    const di = b.addModule("di", .{
        .root_source_file = b.path("pkg/di/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });

    const router = b.addModule("router", .{
        .root_source_file = b.path("pkg/router/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    router.addImport("base", base);
    router.addImport("extract", extract);
    router.addImport("response", response);

    const server = b.addModule("server", .{
        .root_source_file = b.path("pkg/server/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    server.addImport("base", base);
    server.addImport("router", router);
    server.addImport("di", di);
    server.addImport("extract", extract);
    server.addImport("response", response);

    const app = b.addModule("app", .{
        .root_source_file = b.path("pkg/app/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    app.addImport("base", base);
    app.addImport("router", router);
    app.addImport("di", di);
    app.addImport("middleware", middleware);
    app.addImport("extract", extract);
    app.addImport("response", response);
    app.addImport("server", server);
    app.addImport("log", log);
    app.addImport("config", config);

    const testing_mod = b.addModule("testing", .{
        .root_source_file = b.path("pkg/testing/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    testing_mod.addImport("app", app);

    // 面向应用的唯一公开入口
    const portico = b.addModule("portico", .{
        .root_source_file = b.path("src/portico.zig"),
        .target = target,
        .optimize = optimize,
    });
    portico.addImport("base", base);
    portico.addImport("router", router);
    portico.addImport("di", di);
    portico.addImport("middleware", middleware);
    portico.addImport("extract", extract);
    portico.addImport("response", response);
    portico.addImport("log", log);
    portico.addImport("config", config);
    portico.addImport("testing", testing_mod);
    portico.addImport("server", server);
    portico.addImport("app", app);

    // --- 测试 ---------------------------------------------------------------
    // 每个层单独测试，避免一个层失败掩盖其他层的问题
    const layers = .{
        .{ "base", base },
        .{ "log", log },
        .{ "config", config },
        .{ "testing", testing_mod },
        .{ "response", response },
        .{ "extract", extract },
        .{ "di", di },
        .{ "middleware", middleware },
        .{ "router", router },
        .{ "server", server },
        .{ "app", app },
        .{ "portico", portico },
    };

    const test_step = b.step("test", "Run all layer tests");
    inline for (layers) |entry| {
        const name = entry[0];
        const mod = entry[1];
        const t = b.addTest(.{ .root_module = mod });
        t.root_module.addImport("base", base);
        t.root_module.addImport("di", di);
        t.root_module.addImport("middleware", middleware);
        t.root_module.addImport("extract", extract);
        t.root_module.addImport("response", response);
        t.root_module.addImport("log", log);
        t.root_module.addImport("config", config);
        t.root_module.addImport("testing", testing_mod);
        t.root_module.addImport("router", router);
        t.root_module.addImport("server", server);
        t.root_module.addImport("app", app);
        const run = b.addRunArtifact(t);
        run.step.name = b.fmt("test-{s}", .{name});
        test_step.dependOn(&run.step);
    }

    // --- 编译失败用例 --------------------------------------------------------
    // 断言 tests/compile_errors/*.zig 各自报出首行声明的错误文案。
    // 校验脚本在 scripts/check-compile-errors.sh，需要 bash。
    const compile_errors = b.addSystemCommand(&.{ "bash", "scripts/check-compile-errors.sh" });
    const ce_step = b.step("test-compile-errors", "Assert expected compile errors");
    ce_step.dependOn(&compile_errors.step);

    // --- 示例 ---------------------------------------------------------------
    const hello = b.addExecutable(.{
        .name = "hello",
        .root_module = b.createModule(.{
            .root_source_file = b.path("examples/hello/main.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    hello.root_module.addImport("portico", portico);
    b.installArtifact(hello);

    const run_hello = b.addRunArtifact(hello);
    const run_step = b.step("run-hello", "Run the hello example");
    run_step.dependOn(&run_hello.step);

    // 示例的端到端测试也纳入 `zig build test`
    const hello_test = b.addTest(.{ .root_module = hello.root_module });
    const run_hello_test = b.addRunArtifact(hello_test);
    run_hello_test.step.name = "test-example-hello";
    test_step.dependOn(&run_hello_test.step);
}
