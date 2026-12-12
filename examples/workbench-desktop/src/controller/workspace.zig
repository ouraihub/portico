const portico = @import("portico");
const Session = @import("../service/session.zig").Session;
const service = @import("../service/workspace.zig");
const response = @import("reply.zig");
const Cookie = portico.Header("cookie");

pub const Workspace = struct {
    pub const routes = .{portico.get("/api/workspace", get)};

    fn get(s: *Session, a: portico.RequestArena, c: Cookie) portico.Error!response.Reply {
        const user = try s.require(c.value, a.allocator);
        const data = service.get(s, a.allocator, user) catch |err| return response.map(err);
        return response.json(a.allocator, data);
    }
};
