const std = @import("std");

pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});

    // --- 分层模块 -----------------------------------------------------------
    // 依赖方向：app → server → base → std。低层不导入高层，
    // 由这里的 imports 声明强制：模块只能 import 已声明的依赖。

    const core = b.addModule("core", .{
        .root_source_file = b.path("pkg/core/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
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
    response.addImport("core", core);

    const extract = b.addModule("extract", .{
        .root_source_file = b.path("pkg/extract/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    extract.addImport("base", base);
    extract.addImport("core", core);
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
    router.addImport("core", core);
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
    app.addImport("core", core);

    const testing_mod = b.addModule("testing", .{
        .root_source_file = b.path("pkg/testing/src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    testing_mod.addImport("base", base);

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
    portico.addImport("core", core);
    portico.addImport("testing", testing_mod);
    portico.addImport("server", server);
    portico.addImport("app", app);

    // --- 测试 ---------------------------------------------------------------
    // 每个层单独测试，避免一个层失败掩盖其他层的问题
    const layers = .{
        .{ "base", base },
        .{ "core", core },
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
        t.root_module.addImport("core", core);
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

    // M7-3：微基准与 parser fuzz corpus，不纳入默认 test。
    const bench = b.addExecutable(.{
        .name = "portico-bench-router",
        .root_module = b.createModule(.{
            .root_source_file = b.path("bench/router.zig"),
            .target = target,
            .optimize = .ReleaseFast,
        }),
    });
    bench.root_module.addImport("router", router);
    const bench_run = b.addRunArtifact(bench);
    b.step("bench", "Run routing microbenchmarks").dependOn(&bench_run.step);

    const fuzz = b.createModule(.{
        .root_source_file = b.path("tests/fuzz/input_parsers.zig"),
        .target = target,
        .optimize = optimize,
    });
    fuzz.addImport("extract", extract);
    fuzz.addImport("config", config);
    const fuzz_test = b.addTest(.{ .root_module = fuzz });
    const fuzz_run = b.addRunArtifact(fuzz_test);
    const fuzz_step = b.step("test-fuzz", "Run parser fuzz corpus");
    fuzz_step.dependOn(&fuzz_run.step);
    // --- 示例 ---------------------------------------------------------------
    addHelloExample(b, target, optimize, portico, test_step);
    addUsersExample(b, target, optimize, portico, core, test_step);
}

fn addHelloExample(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
    portico: *std.Build.Module,
    test_step: *std.Build.Step,
) void {
    const app = b.createModule(.{
        .root_source_file = b.path("examples/hello/app.zig"),
        .target = target,
        .optimize = optimize,
    });
    app.addImport("portico", portico);

    const exe = b.addExecutable(.{
        .name = "hello",
        .root_module = b.createModule(.{
            .root_source_file = b.path("examples/hello/main.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    exe.root_module.addImport("hello_app", app);
    b.installArtifact(exe);

    const run = b.addRunArtifact(exe);
    b.step("run-hello", "Run the hello example").dependOn(&run.step);

    const api = b.createModule(.{
        .root_source_file = b.path("examples/hello/tests/api_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    api.addImport("portico", portico);
    api.addImport("hello_app", app);
    _ = addTestRun(b, test_step, "test-example-hello", api);
}

fn addUsersExample(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
    portico: *std.Build.Module,
    core: *std.Build.Module,
    test_step: *std.Build.Step,
) void {
    const root = "examples/users/";

    const domain = b.createModule(.{
        .root_source_file = b.path(root ++ "src/domain/domain.zig"),
        .target = target,
        .optimize = optimize,
    });
    domain.addImport("core", core);

    const errors = b.createModule(.{
        .root_source_file = b.path(root ++ "src/exception/user_error.zig"),
        .target = target,
        .optimize = optimize,
    });
    errors.addImport("core", core);
    const dao_api = b.createModule(.{
        .root_source_file = b.path(root ++ "src/dao/user_dao.zig"),
        .target = target,
        .optimize = optimize,
    });
    dao_api.addImport("domain", domain);
    dao_api.addImport("user_error", errors);
    dao_api.addImport("core", core);

    const dao_impl = b.createModule(.{
        .root_source_file = b.path(root ++ "src/dao/memory/memory_user_dao.zig"),
        .target = target,
        .optimize = optimize,
    });
    dao_impl.addImport("domain", domain);
    dao_impl.addImport("user_dao", dao_api);
    dao_impl.addImport("core", core);

    const service = b.createModule(.{
        .root_source_file = b.path(root ++ "src/service/user_service.zig"),
        .target = target,
        .optimize = optimize,
    });
    service.addImport("domain", domain);
    service.addImport("user_error", errors);
    service.addImport("user_dao", dao_api);
    service.addImport("core", core);
    service.addImport("user_rules", b.createModule(.{
        .root_source_file = b.path(root ++ "src/service/user_rules.zig"),
        .target = target,
        .optimize = optimize,
    }));

    const app_config = b.createModule(.{
        .root_source_file = b.path(root ++ "src/config/app_config.zig"),
        .target = target,
        .optimize = optimize,
    });
    app_config.addImport("portico", portico);

    const controller = b.createModule(.{
        .root_source_file = b.path(root ++ "src/controller/user_controller.zig"),
        .target = target,
        .optimize = optimize,
    });
    controller.addImport("portico", portico);
    controller.addImport("domain", domain);

    const application = b.createModule(.{
        .root_source_file = b.path(root ++ "application.zig"),
        .target = target,
        .optimize = optimize,
    });
    application.addImport("portico", portico);
    application.addImport("app_config", app_config);
    application.addImport("user_service", service);
    application.addImport("user_controller", controller);
    application.addImport("memory_user_dao", dao_impl);

    const exe = b.addExecutable(.{
        .name = "users",
        .root_module = b.createModule(.{
            .root_source_file = b.path(root ++ "main.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    exe.root_module.addImport("portico", portico);
    exe.root_module.addImport("users_application", application);
    b.installArtifact(exe);

    const run = b.addRunArtifact(exe);
    run.setCwd(b.path(root));
    run.addPassthruArgs();
    b.step("run-users", "Run the users example").dependOn(&run.step);

    _ = addTestRun(b, test_step, "test-users-domain", domain);

    const dao_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/dao/memory_user_dao_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    dao_test.addImport("core", core);
    dao_test.addImport("domain", domain);
    dao_test.addImport("user_dao", dao_api);
    dao_test.addImport("memory_user_dao", dao_impl);
    _ = addTestRun(b, test_step, "test-users-dao", dao_test);

    const service_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/service/user_service_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    service_test.addImport("core", core);
    service_test.addImport("domain", domain);
    service_test.addImport("user_dao", dao_api);
    service_test.addImport("user_service", service);
    _ = addTestRun(b, test_step, "test-users-service", service_test);

    const controller_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/controller/user_controller_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    controller_test.addImport("portico", portico);
    controller_test.addImport("users_application", application);
    _ = addTestRun(b, test_step, "test-users-controller", controller_test);

    const config_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/config/application_config_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    config_test.addImport("portico", portico);
    config_test.addImport("users_application", application);
    const config_run = addTestRun(b, test_step, "test-users-config", config_test);
    config_run.setCwd(b.path(root));
}

fn addTestRun(b: *std.Build, test_step: *std.Build.Step, name: []const u8, module: *std.Build.Module) *std.Build.Step.Run {
    const t = b.addTest(.{ .root_module = module });
    const run = b.addRunArtifact(t);
    run.step.name = name;
    test_step.dependOn(&run.step);
    return run;
}
