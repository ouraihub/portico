const std = @import("std");
const DatabaseConfig = @import("dao/db.zig").DatabaseConfig;
const session = @import("service/session.zig");
const LogLevel = @import("portico").log.Level;

pub const default_port: u16 = 8086;
pub const Config = struct { database: DatabaseConfig, session: session.Config, log_level: LogLevel };

const Mysql = struct {
    host: []const u8,
    port: u16 = 3306,
    database: []const u8,
    username: []const u8,
    password_env: []const u8,
    tls: bool = true,
    tls_ca: ?[]const u8 = null,
};

const File = struct {
    database: struct {
        backend: enum { sqlite, mysql } = .sqlite,
        sqlite: ?struct { path: []const u8 = "workbench.db" } = null,
        mysql: ?Mysql = null,
    } = .{},
    utc_offset_minutes: i16 = 480,
    lan_origin: []const u8 = "",
    browser_registration: bool = false,
    admin_email: ?[]const u8 = null,
    log_level: LogLevel = .info,
};

pub fn dataDir(init: std.process.Init, override: ?[]const u8) ![]const u8 {
    if (override) |path| {
        if (!fullyQualified(path) or std.mem.indexOfScalar(u8, path, 0) != null) return error.InvalidDataDirectory;
        return path;
    }
    const arena = init.arena.allocator();
    const exe_dir = try std.process.executableDirPathAlloc(init.io, arena);
    return std.fs.path.join(arena, &.{ exe_dir, "data" });
}

pub fn fullyQualified(path: []const u8) bool {
    return switch (std.fs.path.getWin32PathType(u8, path)) {
        .drive_absolute, .unc_absolute => true,
        // GetModuleFileNameW can yield a Win32 extended-length path.
        .local_device => std.mem.startsWith(u8, path, "\\\\?\\"),
        else => false,
    };
}

pub fn load(init: std.process.Init, data: std.Io.Dir, data_path: []const u8) !Config {
    const arena = init.arena.allocator();
    const config_name = "application.zon";
    const limit: std.Io.Limit = .limited(64 * 1024);
    const text = data.readFileAllocOptions(init.io, config_name, init.gpa, limit, .of(u8), 0) catch |err| blk: {
        if (err != error.FileNotFound) return err;
        var pending = try data.createFileAtomic(init.io, config_name, .{});
        defer pending.deinit(init.io);
        try pending.file.writeStreamingAll(init.io, @embedFile("application-default.zon"));
        pending.link(init.io) catch |link_err| switch (link_err) {
            error.PathAlreadyExists => {}, // Read the configuration created by someone else.
            else => return link_err,
        };
        break :blk try data.readFileAllocOptions(init.io, config_name, init.gpa, limit, .of(u8), 0);
    };
    defer init.gpa.free(text);
    if (std.mem.indexOfScalar(u8, text, 0) != null) return error.InvalidConfiguration;
    var diagnostics: std.zon.parse.Diagnostics = undefined;
    const file = try std.zon.parse.fromSlice(File, .{
        .gpa = init.gpa,
        .arena = arena,
        .source = text,
        .diagnostics = &diagnostics,
    });

    if (file.utc_offset_minutes < -720 or file.utc_offset_minutes > 840) return error.InvalidConfiguration;
    if (file.lan_origin.len != 0) try validateLanOrigin(file.lan_origin);
    return .{
        .log_level = file.log_level,
        .session = .{
            .local_origin = "", // Set from the bound listener before serving.
            .lan_origin = file.lan_origin,
            .utc_offset_minutes = file.utc_offset_minutes,
            .browser_registration = file.browser_registration,
            .admin_email = if (file.admin_email) |email| session.normalizeEmail(arena, email) catch |err| switch (err) {
                error.BadRequest => return error.InvalidConfiguration,
                else => return err,
            } else null,
        },
        .database = .{ .source = switch (file.database.backend) {
            .sqlite => blk: {
                if (file.database.mysql != null) return error.InvalidConfiguration;
                const path = if (file.database.sqlite) |sqlite| sqlite.path else "workbench.db";
                break :blk .{ .sqlite = .{ .path = try resolvePath(arena, data_path, path) } };
            },
            .mysql => blk: {
                if (file.database.sqlite != null) return error.InvalidConfiguration;
                const mysql = file.database.mysql orelse return error.InvalidConfiguration;
                if (mysql.host.len == 0 or mysql.port == 0 or mysql.database.len == 0 or mysql.username.len == 0 or
                    std.ascii.eqlIgnoreCase(mysql.username, "root") or mysql.password_env.len == 0 or
                    std.mem.indexOfAny(u8, mysql.password_env, "=\x00") != null) return error.InvalidConfiguration;
                const password = init.environ_map.get(mysql.password_env) orelse return error.MissingMysqlPassword;
                if (password.len == 0) return error.MissingMysqlPassword;
                if (mysql.tls_ca != null and !mysql.tls) return error.InvalidConfiguration;
                break :blk .{ .mysql = .{
                    .host = mysql.host,
                    .port = mysql.port,
                    .database = mysql.database,
                    .username = mysql.username,
                    .password = password,
                    .tls = mysql.tls,
                    .tls_ca = if (mysql.tls_ca) |path| try resolvePath(arena, data_path, path) else null,
                } };
            },
        } },
    };
}

fn resolvePath(arena: std.mem.Allocator, data: []const u8, path: []const u8) ![]const u8 {
    if (path.len == 0 or std.mem.indexOfScalar(u8, path, 0) != null) return error.InvalidConfiguration;
    if (fullyQualified(path)) return path;
    if (std.fs.path.getWin32PathType(u8, path) != .relative) return error.InvalidConfiguration;
    return std.fs.path.join(arena, &.{ data, path });
}

fn validateLanOrigin(origin: []const u8) !void {
    const prefix = "https://";
    if (!std.mem.startsWith(u8, origin, prefix)) return error.InvalidConfiguration;
    var fields = std.mem.splitScalar(u8, origin[prefix.len..], ':');
    const host = fields.first();
    std.Io.net.HostName.validate(host) catch return error.InvalidConfiguration;
    if (std.ascii.eqlIgnoreCase(host, "localhost") or std.ascii.eqlIgnoreCase(host, "localhost.") or
        std.mem.endsWith(u8, host, ".") or std.mem.indexOfScalar(u8, host, '.') == null) return error.InvalidConfiguration;
    if (std.Io.net.IpAddress.parse(host, 0)) |_| return error.InvalidConfiguration else |_| {}
    for (host) |c| if (std.ascii.isUpper(c)) return error.InvalidConfiguration;
    if (fields.next()) |port| {
        if (port.len == 0 or port[0] == '0' or fields.next() != null) return error.InvalidConfiguration;
        for (port) |c| if (!std.ascii.isDigit(c)) return error.InvalidConfiguration;
        const n = std.fmt.parseInt(u16, port, 10) catch return error.InvalidConfiguration;
        if (n == 443) return error.InvalidConfiguration; // browsers omit default ports from Host and Origin
    }
}
