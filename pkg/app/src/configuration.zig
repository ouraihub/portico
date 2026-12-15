const std = @import("std");
const config_mod = @import("config");

/// 加载外部化配置。
///
/// 优先级（低 → 高）：字段默认值 → `<dir>/application.zon`
/// → profile 文件逐字段覆盖 → 环境变量 → 命令行。
/// profile 取自 `load.profile`，为空时使用配置前缀的 `PROFILE` 环境变量。
/// `load.args` 通常来自 `config.processArgs(proc.minimal.args, arena)`。
///
/// 失败时 `diag` 给出文件与行列（或违规字段名），调用方打印后退出。
/// 文件配置与文件诊断由 `proc.arena` 持有。命令行诊断借用 `load.args`。
pub fn loadConfig(
    comptime Cfg: type,
    proc: std.process.Init,
    load: config_mod.LoadOptions,
    diag: *config_mod.Diag,
) !Cfg {
    const gpa = proc.gpa;
    const arena = proc.arena.allocator();

    diag.* = .{};
    var path_buf: [512]u8 = undefined;

    // 1) 基础文件
    const base_path = try std.fmt.bufPrint(&path_buf, "{s}/application.zon", .{load.dir});
    var cfg = try config_mod.loadFromFile(Cfg, proc.io, gpa, arena, base_path, diag);
    if (!load.allow_secrets_in_file) try rejectSecret(Cfg, cfg, arena, base_path, diag);

    // 2) profile 只覆盖显式字段，未设置的字段沿用基础配置。
    const profile = if (load.profile.len > 0)
        load.profile
    else
        (try config_mod.environment.lookupEnv(proc.environ_map.*, load.env_prefix, "PROFILE")) orelse "";
    if (profile.len > 0) {
        const profile_path = try std.fmt.bufPrint(
            &path_buf,
            "{s}/application-{s}.zon",
            .{ load.dir, profile },
        );
        try config_mod.overlayFromFile(Cfg, &cfg, proc.io, gpa, arena, profile_path, diag);
        if (!load.allow_secrets_in_file) try rejectSecret(Cfg, cfg, arena, profile_path, diag);
    }

    // 3) 环境变量覆盖；profile 与字段覆盖使用同一前缀
    try config_mod.applyEnv(Cfg, &cfg, proc.environ_map.*, load.env_prefix);

    // 4) 命令行（第 0 个是程序名，applyArgs 会跳过非 `--` 项）
    try config_mod.applyArgs(Cfg, &cfg, load.args, diag);

    return cfg;
}

fn rejectSecret(comptime Cfg: type, cfg: Cfg, arena: std.mem.Allocator, path: []const u8, diag: *config_mod.Diag) !void {
    if (config_mod.findSecretInConfig(Cfg, cfg)) |field| {
        // 只报字段名，不报值
        diag.* = .{ .path = try arena.dupe(u8, path), .message = field };
        return error.SecretInFile;
    }
}
