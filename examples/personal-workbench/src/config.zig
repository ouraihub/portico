const std = @import("std");
const DatabaseConfig = @import("dao/db.zig").DatabaseConfig;
const SessionConfig = @import("service/session.zig").Config;

pub const Config = struct { port: u16, database: DatabaseConfig, session: SessionConfig };

pub fn load(init: std.process.Init) !Config {
    const env = init.environ_map;
    const port = try std.fmt.parseInt(u16, env.get("PORTICO_PREVIEW_PORT") orelse "8086", 10);
    const offset = try std.fmt.parseInt(i16, env.get("PORTICO_UTC_OFFSET_MINUTES") orelse "480", 10);
    const secure = env.get("PORTICO_SECURE_COOKIE") orelse "0";
    const origin = env.get("PORTICO_ORIGIN") orelse "";
    const path = env.get("PORTICO_DB_PATH") orelse "workbench.db";
    const secure_cookie = std.mem.eql(u8, secure, "1");
    if ((!secure_cookie and !std.mem.eql(u8, secure, "0")) or offset < -720 or offset > 840 or path.len == 0) return error.InvalidConfiguration;
    if (secure_cookie and !std.mem.startsWith(u8, origin, "https://")) return error.InvalidConfiguration;
    if (origin.len != 0) {
        const scheme = if (secure_cookie) "https://" else "http://";
        if (!std.mem.startsWith(u8, origin, scheme) or origin.len == scheme.len or std.mem.indexOfAny(u8, origin[scheme.len..], "/?#@ \t\r\n") != null) return error.InvalidConfiguration;
    }
    return .{ .port = port, .database = .{ .path = path, .io = init.io }, .session = .{
        .utc_offset_minutes = offset,
        .secure_cookie = secure_cookie,
        .origin = origin,
    } };
}
