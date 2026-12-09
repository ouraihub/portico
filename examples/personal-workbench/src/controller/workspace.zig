const std = @import("std");
const portico = @import("portico");
const Session = @import("../service/session.zig").Session;
const service = @import("../service/workspace.zig");
const response = @import("reply.zig");
const Cookie = portico.Header("cookie");
const Origin = portico.Header("origin");
const Host = portico.Header("host");

pub const Workspace = struct {
    pub const routes = .{
        portico.get("/api/workspace", get),
        portico.post("/api/workspace/import", importWorkspace),
    };

    fn get(s: *Session, a: portico.RequestArena, c: Cookie) portico.Error!response.Reply {
        const user = try s.require(c.value, a.allocator);
        const data = service.get(s, a.allocator, user) catch |err| return response.map(err);
        return response.json(a.allocator, data);
    }

    fn importWorkspace(s: *Session, a: portico.RequestArena, c: Cookie, origin: Origin, host: Host, body: portico.Json(std.json.Value)) portico.Error!response.Reply {
        const user = try s.writeUser(c.value, origin.value, host.value, a.allocator);
        const data = service.importData(s, a.allocator, user, body.value) catch |err| return response.map(err);
        return response.json(a.allocator, data);
    }
};
