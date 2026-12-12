const std = @import("std");
const security = @import("portico_desktop").security;
const eql = std.mem.eql;

pub const Guard = struct {
    native: security.Guard,
    local_origin: []const u8,
    lan_origin: []const u8,
    tunnel: *@import("tunnel.zig").Tunnel,

    pub fn check(context: *const anyopaque, req: *const std.http.Server.Request) ?std.http.Status {
        const self: *const Guard = @ptrCast(@alignCast(context));
        const target = req.head.target;
        // Portico strips the query and skips empty path segments; it does not
        // percent-decode route literals. Use the same semantics before dispatch.
        const path = target[0 .. std.mem.indexOfScalar(u8, target, '?') orelse target.len];
        var parts = std.mem.tokenizeScalar(u8, path, '/');
        const first = parts.next() orelse "";
        const second = parts.next() orelse "";
        if (eql(u8, first, "api") and eql(u8, second, "ipc"))
            return security.Guard.check(&self.native, req);

        if (!validTarget(target)) return .bad_request;
        var host: ?[]const u8 = null;
        var origin: ?[]const u8 = null;
        var token: ?[]const u8 = null;
        var headers = req.iterateHeaders();
        while (headers.next()) |header| {
            if (std.mem.trimEnd(u8, header.name, " \t").len != header.name.len) return .bad_request;
            const field = if (std.ascii.eqlIgnoreCase(header.name, "host"))
                &host
            else if (std.ascii.eqlIgnoreCase(header.name, "origin"))
                &origin
            else if (std.ascii.eqlIgnoreCase(header.name, security.token_header))
                &token
            else
                continue;
            if (field.* != null) return .bad_request;
            field.* = header.value;
        }
        if (token != null) return .forbidden;
        const actual = host orelse return .bad_request;
        const local = eql(u8, actual, self.local_origin["http://".len..]);
        if (!local) {
            if (eql(u8, first, "api") and eql(u8, second, "desktop")) return .forbidden;
            const lan = self.lan_origin.len != 0 and eql(u8, actual, self.lan_origin["https://".len..]);
            if (!lan and !self.tunnel.matches(actual)) return .forbidden;
            if (eql(u8, first, "api") and eql(u8, second, "auth") and
                eql(u8, parts.next() orelse "", "register") and parts.next() == null) return .forbidden;
        }
        if (origin) |value| {
            const scheme = if (local) "http://" else "https://";
            if (!std.mem.startsWith(u8, value, scheme) or !eql(u8, value[scheme.len..], actual)) return .forbidden;
        } else switch (req.head.method) {
            .GET, .HEAD, .OPTIONS => {},
            else => return .forbidden,
        }
        return null;
    }
};

fn validTarget(target: []const u8) bool {
    if (target.len == 0 or target[0] != '/') return false;
    var i: usize = 0;
    while (i < target.len) : (i += 1) {
        const c = target[i];
        if (std.ascii.isAlphanumeric(c)) continue;
        switch (c) {
            '/', '?', '-', '.', '_', '~', '!', '$', '&', '\'', '(', ')', '*', '+', ',', ';', '=', ':', '@' => {},
            '%' => {
                if (target.len - i < 3 or !std.ascii.isHex(target[i + 1]) or !std.ascii.isHex(target[i + 2])) return false;
                i += 2;
            },
            else => return false,
        }
    }
    return true;
}
