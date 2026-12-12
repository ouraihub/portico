const std = @import("std");
const portico = @import("portico");

pub const entry = "/personal-workbench";
pub const operation = "open_online_panel";

pub const Panel = struct {
    // The composition root sets this from the bound listener before start.
    port: u16 = 0,

    pub const routes = .{portico.post("/api/ipc/" ++ operation, open)};

    fn open(self: *Panel, _: portico.Json(struct {})) portico.Error!portico.json(struct { opened: bool }) {
        var url_buffer: ["http://127.0.0.1:65535".len + entry.len]u8 = undefined;
        const url = std.fmt.bufPrint(&url_buffer, "http://127.0.0.1:{d}" ++ entry, .{self.port}) catch unreachable;
        try openTarget(std.heap.page_allocator, url);
        return .{ .value = .{ .opened = true } };
    }
};

// Only call with the fixed local panel URL or the actual application log directory.
pub fn openTarget(arena: std.mem.Allocator, target: []const u8) portico.Error!void {
    const wide = std.unicode.utf8ToUtf16LeAllocZ(arena, target) catch |err| switch (err) {
        error.OutOfMemory => return error.OutOfMemory,
        else => return error.ServiceUnavailable,
    };
    defer arena.free(wide);
    if (CoInitializeEx(null, 2) < 0) return error.ServiceUnavailable; // COINIT_APARTMENTTHREADED
    defer CoUninitialize();
    const verb = std.unicode.utf8ToUtf16LeStringLiteral("open");
    if (ShellExecuteW(null, verb, wide, null, null, 1) <= 32) return error.ServiceUnavailable;
}

extern "shell32" fn ShellExecuteW(?*anyopaque, [*:0]const u16, [*:0]const u16, ?[*:0]const u16, ?[*:0]const u16, c_int) callconv(.winapi) isize;
extern "ole32" fn CoInitializeEx(?*anyopaque, u32) callconv(.winapi) i32;
extern "ole32" fn CoUninitialize() callconv(.winapi) void;
