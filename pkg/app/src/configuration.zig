const std = @import("std");
const config_mod = @import("config");
const Io = std.Io;

/// 加载外部化配置。
///
/// 优先级（低 → 高）：字段默认值 → `<dir>/application.zon`
/// → `<dir>/application-<profile>.zon` → 环境变量 `APP_*` → 命令行。
/// profile 取自 `load.profile`，为空时读环境变量 `<prefix>PROFILE`。
/// `load.args` 通常来自 `config.processArgs(proc.minimal.args, arena)`。
///
/// 失败时 `diag` 给出文件与行列（或违规字段名），调用方打印后退出。
/// 字符串字段分配在 `proc.arena`，生命周期与进程相同。
pub fn loadConfig(
    comptime Cfg: type,
    proc: std.process.Init,
    load: config_mod.LoadOptions,
    diag: *config_mod.Diag,
) !Cfg {
    const gpa = proc.gpa;
    const arena = proc.arena.allocator();

    var path_buf: [512]u8 = undefined;

    // 1) 基础文件
    const base_path = try std.fmt.bufPrint(&path_buf, "{s}/application.zon", .{load.dir});
    var cfg = try config_mod.loadFromFile(Cfg, proc.io, gpa, arena, base_path, diag);
    if (!load.allow_secrets_in_file) try rejectSecret(Cfg, cfg, base_path, diag);

    // 2) profile 文件：整体替换，而不是逐字段合并。
    //    ZON 解析出来的是完整 struct，未写的字段取默认值，
    //    逐字段合并需要知道「哪些字段被写过」，std.zon 不提供这个信息。
    //    因此 profile 文件应写出该环境下需要的全部非默认字段。
    const profile = if (load.profile.len > 0)
        load.profile
    else
        envProfile(proc.environ_map, load.env_prefix);
    if (profile.len > 0) {
        const profile_path = try std.fmt.bufPrint(
            &path_buf,
            "{s}/application-{s}.zon",
            .{ load.dir, profile },
        );
        if (fileExists(proc.io, profile_path)) {
            cfg = try config_mod.loadFromFile(Cfg, proc.io, gpa, arena, profile_path, diag);
            if (!load.allow_secrets_in_file) try rejectSecret(Cfg, cfg, profile_path, diag);
        }
    }

    // 3) 环境变量（编译期前缀固定为 APP_；自定义前缀走 applyEnv 直接调用）
    try config_mod.applyEnv(Cfg, &cfg, proc.environ_map.*, "APP_");

    // 4) 命令行（第 0 个是程序名，applyArgs 会跳过非 `--` 项）
    try config_mod.applyArgs(Cfg, &cfg, load.args, diag);

    return cfg;
}

fn rejectSecret(comptime Cfg: type, cfg: Cfg, path: []const u8, diag: *config_mod.Diag) !void {
    if (config_mod.findSecretInConfig(Cfg, cfg)) |field| {
        // 只报字段名，不报值
        diag.* = .{ .path = path, .message = field };
        return error.SecretInFile;
    }
}

fn envProfile(environ: *std.process.Environ.Map, prefix: []const u8) []const u8 {
    var key_buf: [64]u8 = undefined;
    const key = std.fmt.bufPrint(&key_buf, "{s}PROFILE", .{prefix}) catch return "";
    return environ.get(key) orelse "";
}

fn fileExists(io: Io, path: []const u8) bool {
    const f = std.Io.Dir.cwd().openFile(io, path, .{}) catch return false;
    f.close(io);
    return true;
}
