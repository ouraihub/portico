const std = @import("std");
const win = @import("win32.zig");
const Error = @import("../../error.zig").Error;
const validAppId = @import("../../manifest.zig").validAppId;
const Allocator = std.mem.Allocator;
const Guid = std.os.windows.GUID;
const local_app_data = Guid.parse("{F1B32785-6FBA-4FCF-9D55-7B8E7F157091}");

extern "shell32" fn SHGetKnownFolderPath(*const Guid, u32, ?win.HANDLE, *?[*:0]u16) callconv(.winapi) i32;
extern "ole32" fn CoTaskMemFree(?*anyopaque) callconv(.winapi) void;

pub const Paths = struct {
    /// Create the requested directory and return a caller-owned native path.
    pub fn appData(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, null);
    }
    pub fn cache(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "cache");
    }
    pub fn logs(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "logs");
    }
    pub fn webviewData(allocator: Allocator, io: std.Io, app_id: []const u8) Error![]u8 {
        return resolve(allocator, io, app_id, "webview2");
    }
};

fn resolve(allocator: Allocator, io: std.Io, app_id: []const u8, child: ?[]const u8) Error![]u8 {
    if (!validAppId(app_id)) return error.PlatformFailure;
    var wide: ?[*:0]u16 = null;
    defer CoTaskMemFree(wide);
    if (SHGetKnownFolderPath(&local_app_data, 0, null, &wide) < 0) return error.PlatformFailure;
    const root = std.unicode.wtf16LeToWtf8Alloc(allocator, std.mem.span(wide orelse return error.PlatformFailure)) catch
        return error.PlatformFailure;
    defer allocator.free(root);
    if (!std.fs.path.isAbsolute(root)) return error.PlatformFailure;
    const path = std.fs.path.join(allocator, &.{ root, app_id, child orelse "" }) catch return error.PlatformFailure;
    errdefer allocator.free(path);
    std.Io.Dir.cwd().createDirPath(io, path) catch return error.PlatformFailure;
    return path;
}
