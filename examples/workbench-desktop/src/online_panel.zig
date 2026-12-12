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
        var wide: [url_buffer.len + 1]u16 = undefined;
        const len = std.unicode.utf8ToUtf16Le(&wide, url) catch unreachable;
        wide[len] = 0;
        // ShellExecute may delegate to a COM shell extension. The request runs on a worker thread.
        if (CoInitializeEx(null, 2) < 0) return error.ServiceUnavailable; // COINIT_APARTMENTTHREADED
        defer CoUninitialize();
        const verb = std.unicode.utf8ToUtf16LeStringLiteral("open");
        if (ShellExecuteW(null, verb, wide[0..len :0], null, null, 1) <= 32) return error.ServiceUnavailable;
        return .{ .value = .{ .opened = true } };
    }
};

extern "shell32" fn ShellExecuteW(?*anyopaque, [*:0]const u16, [*:0]const u16, ?[*:0]const u16, ?[*:0]const u16, c_int) callconv(.winapi) isize;
extern "ole32" fn CoInitializeEx(?*anyopaque, u32) callconv(.winapi) i32;
extern "ole32" fn CoUninitialize() callconv(.winapi) void;
