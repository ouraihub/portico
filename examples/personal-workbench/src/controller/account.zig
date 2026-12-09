const portico = @import("portico");
const session = @import("../service/session.zig");
const response = @import("reply.zig");
const Reply = response.Reply;
const Cookie = portico.Header("cookie");
const Origin = portico.Header("origin");
const Host = portico.Header("host");
const Arena = portico.RequestArena;
const Register = struct { email: []const u8, name: []const u8, password: []const u8 };
const Login = struct { identifier: ?[]const u8 = null, email: ?[]const u8 = null, password: []const u8, remember: bool = false };

pub const Account = struct {
    pub const routes = .{
        portico.post("/api/auth/register", register), portico.post("/api/auth/login", login),
        portico.get("/api/auth/me", me),              portico.post("/api/auth/logout", logout),
    };

    fn register(s: *session.Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: portico.Json(Register)) portico.Error!Reply {
        try s.checkOrigin(origin.value, host.value);
        const result = s.register(a.allocator, body.value.email, body.value.name, body.value.password, cookie.value) catch |err| return response.map(err);
        var reply = try response.json(a.allocator, result.user);
        reply.status = .created;
        reply.cookie = result.cookie;
        return reply;
    }

    fn login(s: *session.Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: portico.Json(Login)) portico.Error!Reply {
        try s.checkOrigin(origin.value, host.value);
        const identifier = body.value.identifier orelse body.value.email orelse return error.BadRequest;
        const result = s.login(a.allocator, identifier, body.value.password, body.value.remember, cookie.value) catch |err| return response.map(err);
        var reply = try response.json(a.allocator, result.user);
        reply.cookie = result.cookie;
        return reply;
    }

    fn me(s: *session.Session, a: Arena, cookie: Cookie) portico.Error!Reply {
        const user_id = try s.require(cookie.value, a.allocator);
        return response.json(a.allocator, s.user(a.allocator, user_id) catch |err| return response.map(err));
    }

    fn logout(s: *session.Session, a: Arena, cookie: Cookie, origin: Origin, host: Host) portico.Error!Reply {
        try s.checkOrigin(origin.value, host.value);
        var reply = response.empty;
        reply.cookie = s.logout(a.allocator, cookie.value) catch |err| return response.map(err);
        return reply;
    }
};
