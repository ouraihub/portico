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
    di.addImport("log", log);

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

    const desktop = if (b.option(bool, "desktop", "Enable the separate Portico desktop module") orelse false)
        b.addModule("portico_desktop", .{
            .root_source_file = b.path("pkg/desktop/src/root.zig"),
            .target = target,
            .optimize = optimize,
        })
    else
        null;
    const webview2_sdk = b.option([]const u8, "webview2-sdk", "Path to the pinned, extracted WebView2 SDK");
    const webkitgtk = b.option(bool, "webkitgtk", "Enable the Linux x64 WebKitGTK 4.1 host") orelse false;
    if (desktop) |module| {
        const desktop_build = @import("pkg/desktop/build.zig");
        desktop_build.configureWindows(b, module, webview2_sdk);
        desktop_build.configureLinux(b, module, webkitgtk);
    }


    // --- portico_sql（可选数据库访问层）------------------------------------
    const enable_sql = b.option(bool, "sql", "Enable the portico_sql database module") orelse false;
    const sql_mod = if (enable_sql)
        b.addModule("portico_sql", .{
            .root_source_file = b.path("pkg/sql/src/root.zig"),
            .target = target,
            .optimize = optimize,
        })
    else
        null;
    if (sql_mod) |mod| {
        mod.addImport("core", core);
        mod.addImport("log", log);
        // MySQL 后端：myzql 驱动
        const myzql_dep = b.dependency("myzql", .{});
        mod.addImport("myzql", myzql_dep.module("myzql"));
        // SQL Server 后端：ODBC 链接
        if (target.result.os.tag == .windows) mod.linkSystemLibrary("odbc32", .{});
        // SQLite 后端：应用自备 sqlite3 translateC import
    }

    if (!b.isRoot()) return;

    const structure = b.addSystemCommand(&.{ "bash", "scripts/check-structure.sh" });
    b.step("check", "Check toolchain, formatting, and source layout").dependOn(&structure.step);

    // --- 测试 ---------------------------------------------------------------
    const test_step = b.step("test", "Run framework and example tests");
    const web_test_step = b.step("test-web", "Run web response and extraction tests");
    if (desktop) |module| {
        const desktop_checks = @import("pkg/desktop/build.zig");
        desktop_checks.addUnitTests(b, test_step, module, portico);
        desktop_checks.addWindowSmoke(b, target, optimize);
    }
    const test_modules = .{
        .{ "base", base },
        .{ "core", core },
        .{ "config", config },
        .{ "di", di },
        .{ "extract", extract },
        .{ "log", log },
        .{ "middleware", middleware },
        .{ "response", response },
        .{ "router", router },
        .{ "server", server },
        .{ "app", app },
        .{ "portico", portico },
        .{ "testing_request", b.createModule(.{
            .root_source_file = b.path("pkg/testing/src/request.zig"),
            .target = target,
            .optimize = optimize,
        }) },
        .{ "testing_response", b.createModule(.{
            .root_source_file = b.path("pkg/testing/src/response.zig"),
            .target = target,
            .optimize = optimize,
        }) },
    };
    const suites = .{
        .{ "unit/base/base_test", .{"base"} },
        .{ "unit/core/core_test", .{"core"} },
        .{ "unit/config/config_test", .{"config"} },
        .{ "unit/di/di_test", .{"di"} },
        .{ "unit/extract/extract", .{ "extract", "core" } },
        .{ "unit/log/logger", .{"log"} },
        .{ "unit/log/redact", .{"log"} },
        .{ "unit/log/sink", .{"log"} },
        .{ "unit/log/types", .{"log"} },
        .{ "unit/middleware/middleware", .{"middleware"} },
        .{ "unit/response/response", .{ "response", "core" } },
        .{ "unit/router/declaration", .{"router"} },
        .{ "unit/router/pattern", .{ "router", "base" } },
        .{ "unit/router/table", .{ "router", "extract" } },
        .{ "unit/testing/request", .{"testing_request"} },
        .{ "unit/testing/response", .{"testing_response"} },
        .{ "integration/app_test", .{ "app", "router", "config", "log" } },
        .{ "integration/app_alloc_test", .{"portico"} },
        .{ "integration/web_response_test", .{"portico"} },
        .{ "integration/server_test", .{ "server", "base" } },
    };
    inline for (suites) |suite| {
        const module = b.createModule(.{
            .root_source_file = b.path("tests/" ++ suite[0] ++ ".zig"),
            .target = target,
            .optimize = optimize,
        });
        inline for (suite[1]) |name| {
            inline for (test_modules) |dep| {
                if (comptime std.mem.eql(u8, name, dep[0])) module.addImport(name, dep[1]);
            }
        }
        const run = addTestRun(b, test_step, "test-" ++ suite[0], module);
        if (comptime std.mem.eql(u8, suite[0], "unit/extract/extract") or
            std.mem.eql(u8, suite[0], "unit/response/response") or
            std.mem.eql(u8, suite[0], "integration/web_response_test"))
        {
            web_test_step.dependOn(&run.step);
        }
    }

    // --- SQL 集成测试（需要 -Dsql=true 且本地 MySQL 运行）--------------------
    if (sql_mod) |mod| {
        const sql_test_step = b.step("test-sql", "Run SQL integration tests");

        const contract_options = b.addOptions();
        contract_options.addOption(?u16, "mysql_port", b.option(u16, "sql-test-mysql-port", "Loopback port for a disposable MySQL contract fixture"));
        contract_options.addOption(?[]const u8, "mysql_ca", b.option([]const u8, "sql-test-mysql-ca", "Optional CA file to require and verify TLS for the MySQL fixture"));

        // Fixed-backend and runtime tests share the disposable MySQL fixture.
        const mysql_test = b.createModule(.{
            .root_source_file = b.path("tests/integration/sql/mysql_test.zig"),
            .target = target,
            .optimize = optimize,
        });
        mysql_test.addImport("portico_sql", mod);
        mysql_test.addImport("core", core);
        mysql_test.addImport("log", log);
        mysql_test.addOptions("contract_options", contract_options);
        _ = addTestRun(b, sql_test_step, "test-sql-mysql", mysql_test);

        // SQLite 测试（内存数据库，无外部依赖）
        const sqlite_test = b.createModule(.{
            .root_source_file = b.path("tests/integration/sql/sqlite_test.zig"),
            .target = target,
            .optimize = optimize,
        });
        sqlite_test.addImport("portico_sql", mod);
        sqlite_test.addImport("core", core);
        sqlite_test.addImport("log", log);
        // translateC + sqlite3.c（复用 personal-workbench 的 vendor）
        const sqlite_tc = b.addTranslateC(.{
            .root_source_file = b.path("examples/personal-workbench/vendor/sqlite/sqlite3.h"),
            .target = target,
            .optimize = optimize,
        });
        const sqlite3_mod = sqlite_tc.createModule();
        sqlite_test.addImport("sqlite3", sqlite3_mod);
        mod.addImport("sqlite3", sqlite3_mod);
        sqlite_test.addCSourceFile(.{
            .file = b.path("examples/personal-workbench/vendor/sqlite/sqlite3.c"),
            .flags = &.{ "-DSQLITE_OMIT_LOAD_EXTENSION", "-DSQLITE_DQS=0" },
        });
        const sqlite_step = b.step("test-sql-sqlite", "Run SQLite integration tests");
        _ = addTestRun(b, sqlite_step, "test-sql-sqlite-run", sqlite_test);
        sql_test_step.dependOn(sqlite_step);
        const contract = b.createModule(.{
            .root_source_file = b.path("tests/integration/sql/data_source_test.zig"),
            .target = target,
            .optimize = optimize,
        });
        contract.addImport("portico_sql", mod);
        contract.addImport("log", log);
        contract.addCSourceFile(.{
            .file = b.path("examples/personal-workbench/vendor/sqlite/sqlite3.c"),
            .flags = &.{ "-DSQLITE_OMIT_LOAD_EXTENSION", "-DSQLITE_DQS=0" },
        });
        contract.addOptions("contract_options", contract_options);
        const contract_step = b.step("test-sql-contract", "Run the runtime data source contract on SQLite and an optional MySQL fixture");
        _ = addTestRun(b, contract_step, "test-sql-contract-run", contract);
        sql_test_step.dependOn(contract_step);

    }

    // --- 编译失败用例 --------------------------------------------------------
    // 断言 tests/compile_errors/*.zig 各自报出首行声明的错误文案。
    // 校验脚本在 scripts/check-compile-errors.sh，需要 bash。
    const compile_errors = b.addSystemCommand(&.{ "bash", "scripts/check-compile-errors.sh" });
    const ce_step = b.step("test-compile-errors", "Assert expected compile errors");
    ce_step.dependOn(&compile_errors.step);

    const consumers = b.addSystemCommand(&.{ "bash", "scripts/check-consumers.sh", "--with-ssr-example" });
    b.step("test-consumers", "Test independent consumers against the core-only package")
        .dependOn(&consumers.step);

    // M7-3：微基准与 parser fuzz corpus，不纳入默认 test。
    const bench = b.addExecutable(.{
        .name = "portico-bench-router",
        .root_module = b.createModule(.{
            .root_source_file = b.path("bench/router.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    bench.root_module.addImport("router", router);
    const bench_run = b.addRunArtifact(bench);
    const bench_step = b.step("bench", "Run routing and request microbenchmarks");
    bench_step.dependOn(&bench_run.step);

    const request_bench = b.addExecutable(.{
        .name = "portico-bench-request",
        .root_module = b.createModule(.{
            .root_source_file = b.path("bench/request.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    request_bench.root_module.addImport("portico", portico);
    const request_bench_run = b.addRunArtifact(request_bench);
    request_bench_run.step.dependOn(&bench_run.step);
    bench_step.dependOn(&request_bench_run.step);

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
        .root_source_file = b.path(root ++ "src/controller/controller.zig"),
        .target = target,
        .optimize = optimize,
    });
    controller.addImport("portico", portico);
    controller.addImport("domain", domain);

    const view = b.createModule(.{
        .root_source_file = b.path(root ++ "src/view/users_page.zig"),
        .target = target,
        .optimize = optimize,
    });
    view.addImport("domain", domain);
    view.addImport("portico", portico);
    controller.addImport("users_view", view);

    const application = b.createModule(.{
        .root_source_file = b.path(root ++ "application.zig"),
        .target = target,
        .optimize = optimize,
    });
    application.addImport("portico", portico);
    application.addImport("app_config", app_config);
    application.addImport("user_service", service);
    application.addImport("controller", controller);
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

    const users_test_step = b.step("test-users", "Run the users example tests");
    test_step.dependOn(users_test_step);

    const dao_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/dao/memory_user_dao_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    dao_test.addImport("core", core);
    dao_test.addImport("domain", domain);
    dao_test.addImport("user_dao", dao_api);
    dao_test.addImport("memory_user_dao", dao_impl);
    _ = addTestRun(b, users_test_step, "test-users-dao", dao_test);

    const service_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/service/user_service_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    service_test.addImport("core", core);
    service_test.addImport("domain", domain);
    service_test.addImport("user_dao", dao_api);
    service_test.addImport("user_service", service);
    _ = addTestRun(b, users_test_step, "test-users-service", service_test);

    const controller_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/controller/user_controller_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    controller_test.addImport("portico", portico);
    controller_test.addImport("users_application", application);
    _ = addTestRun(b, users_test_step, "test-users-controller", controller_test);

    const page_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/controller/user_page_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    page_test.addImport("portico", portico);
    page_test.addImport("users_application", application);
    _ = addTestRun(b, users_test_step, "test-users-page", page_test);

    const config_test = b.createModule(.{
        .root_source_file = b.path(root ++ "tests/config/application_config_test.zig"),
        .target = target,
        .optimize = optimize,
    });
    config_test.addImport("portico", portico);
    config_test.addImport("users_application", application);
    const config_run = addTestRun(b, users_test_step, "test-users-config", config_test);
    config_run.setCwd(b.path(root));
}

fn addTestRun(b: *std.Build, test_step: *std.Build.Step, name: []const u8, module: *std.Build.Module) *std.Build.Step.Run {
    const t = b.addTest(.{ .root_module = module });
    const run = b.addRunArtifact(t);
    run.step.name = name;
    test_step.dependOn(&run.step);
    return run;
}
