//! Build the two examples owned by the framework and register their suites.
const std = @import("std");

/// Install hello and register its API test.
pub fn addHelloExample(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
    portico: *std.Build.Module,
    test_step: *std.Build.Step,
    comptime addTestRun: anytype,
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

/// Install users and register its application and storage tests.
pub fn addUsersExample(
    b: *std.Build,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
    portico: *std.Build.Module,
    core: *std.Build.Module,
    log_mod: *std.Build.Module,
    sql_mod: ?*std.Build.Module,
    test_step: *std.Build.Step,
    comptime addTestRun: anytype,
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
    dao_impl.addImport("user_error", errors);
    dao_impl.addImport("core", core);

    // MySQL DAO — 仅在 -Dsql=true 时可用
    const dao_mysql = if (sql_mod) |sm| blk: {
        const m = b.createModule(.{
            .root_source_file = b.path(root ++ "src/dao/mysql/mysql_user_dao.zig"),
            .target = target,
            .optimize = optimize,
        });
        m.addImport("domain", domain);
        m.addImport("user_dao", dao_api);
        m.addImport("core", core);
        m.addImport("portico_sql", sm);
        m.addImport("log", log_mod);
        break :blk m;
    } else null;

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
    if (dao_mysql) |m| m.addImport("app_config", app_config);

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
    if (dao_mysql) |m| application.addImport("mysql_user_dao", m);
    if (sql_mod) |sm| application.addImport("portico_sql", sm);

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
