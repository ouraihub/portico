const std = @import("std");
const Error = @import("../../error.zig").Error;
const validAppId = @import("../../manifest.zig").validAppId;
const Allocator = std.mem.Allocator;

pub const Paths = struct {
    /// Create the requested directory and return a caller-owned native path.
    pub fn appData(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "XDG_DATA_HOME", ".local/share", "");
    }
    pub fn cache(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "XDG_CACHE_HOME", ".cache", "");
    }
    pub fn logs(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "XDG_STATE_HOME", ".local/state", "logs");
    }
    pub fn webviewData(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "XDG_DATA_HOME", ".local/share", "webview");
    }
};

fn absoluteEnv(name: [*:0]const u8) ?[]const u8 {
    const value = std.mem.span(std.c.getenv(name) orelse return null);
    return if (std.fs.path.isAbsolute(value)) value else null;
}

fn resolve(allocator: Allocator, io: std.Io, app_id: []const u8, variable: [*:0]const u8, fallback: []const u8, child: []const u8) Error![]u8 {
    if (!validAppId(app_id)) return error.PlatformFailure;
    const path = (if (absoluteEnv(variable)) |root|
        std.fs.path.join(allocator, &.{ root, app_id, child })
    else
        std.fs.path.join(allocator, &.{ absoluteEnv("HOME") orelse return error.PlatformFailure, fallback, app_id, child })) catch
        return error.PlatformFailure;
    errdefer allocator.free(path);
    _ = std.Io.Dir.cwd().createDirPathStatus(io, path, .fromMode(0o700)) catch return error.PlatformFailure;
    return path;
}
