const std = @import("std");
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
pub const manage_route = "/api/desktop/manage_users";
pub const proof_operation = "desktop_admin_context";
const Manage = struct {
    action: enum { list, create, disable, enable, reset },
    offset: i64 = 0,
    id: ?[]const u8 = null,
    email: ?[]const u8 = null,
    name: ?[]const u8 = null,
    password: ?[]const u8 = null,
    role: session.Role = .member,
    enabled: bool = true,
};

pub const Account = struct {
    pub const routes = .{
        portico.post("/api/auth/register", register),
        portico.post("/api/auth/login", login),
        portico.get("/api/auth/me", me),
        portico.post("/api/auth/logout", logout),
        portico.get("/api/access", access),
        portico.post("/api/ipc/register_account", registerDesktop),
        portico.post(manage_route, manage),
        portico.post("/api/ipc/" ++ proof_operation, desktopContext),
    };

    fn access(s: *session.Session, a: Arena, host: Host, cookie: Cookie) portico.Error!Reply {
        const lan = s.isLan(host.value);
        const url = if (!lan and s.config.lan_origin.len != 0)
            try std.fmt.allocPrint(a.allocator, "{s}/personal-workbench", .{s.config.lan_origin})
        else
            null;
        return response.json(a.allocator, .{
            .browserRegistration = !lan and s.config.browser_registration,
            .lanUrl = url,
            .userManagement = !lan and try s.canManage(a.allocator, cookie.value),
        });
    }

    fn desktopContext(s: *session.Session, a: Arena, _: portico.Json(struct {})) portico.Error!Reply {
        return response.json(a.allocator, .{ .proof = std.fmt.bytesToHex(s.desktop_proof, .lower) });
    }

    fn manage(s: *session.Session, a: Arena, proof: session.Session.DesktopProof, cookie: Cookie, body: portico.Json(Manage)) portico.Error!Reply {
        try s.requireDesktopAdmin(a.allocator, proof, cookie);
        const value = body.value;
        switch (value.action) {
            .list => return response.json(a.allocator, s.listManagedUsers(a.allocator, value.offset) catch |err| return response.map(err)),
            .create => _ = s.createAccount(a.allocator, value.email orelse return error.BadRequest, value.name orelse return error.BadRequest, value.password orelse return error.BadRequest, value.role, value.enabled) catch |err| return response.map(err),
            .disable, .enable, .reset => s.changeManagedUser(a.allocator, value.id orelse return error.BadRequest, switch (value.action) {
                .disable => .disable,
                .enable => .enable,
                .reset => .{ .reset = value.password orelse return error.BadRequest },
                else => unreachable,
            }) catch |err| return response.map(err),
        }
        return response.json(a.allocator, .{ .saved = true });
    }

    // This route is registered only with the desktop request guard installed.
    fn registerDesktop(s: *session.Session, a: Arena, body: portico.Json(Register)) portico.Error!Reply {
        _ = s.register(a.allocator, body.value.email, body.value.name, body.value.password) catch |err| return response.map(err);
        return response.json(a.allocator, .{ .registered = true });
    }

    fn register(s: *session.Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: portico.Json(Register)) portico.Error!Reply {
        if (!s.config.browser_registration or s.isLan(host.value)) return error.Forbidden;
        try s.checkOrigin(origin.value, host.value);
        _ = s.register(a.allocator, body.value.email, body.value.name, body.value.password) catch |err| return response.map(err);
        const result = s.login(a.allocator, body.value.email, body.value.password, false, cookie.value, false) catch |err| return response.map(err);
        var reply = try response.json(a.allocator, result.user);
        reply.status = .created;
        reply.cookie = result.cookie;
        return reply;
    }

    fn login(s: *session.Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: portico.Json(Login)) portico.Error!Reply {
        try s.checkOrigin(origin.value, host.value);
        const identifier = body.value.identifier orelse body.value.email orelse return error.BadRequest;
        const result = s.login(a.allocator, identifier, body.value.password, body.value.remember, cookie.value, s.isLan(host.value)) catch |err| return response.map(err);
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
        reply.cookie = s.logout(a.allocator, cookie.value, s.isLan(host.value)) catch |err| return response.map(err);
        return reply;
    }
};
