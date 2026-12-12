const std = @import("std");
const portico = @import("portico");
const service = @import("../service/records.zig");
const Session = @import("../service/session.zig").Session;
const reply = @import("reply.zig");
const Reply = reply.Reply;
const Arena = portico.RequestArena;
const Cookie = portico.Header("cookie");
const Origin = portico.Header("origin");
const Host = portico.Header("host");
const Id = portico.Path([]const u8);
const Body = portico.Json(std.json.Value);

pub const Appointments = struct {
    pub const routes = .{ portico.get("/api/appointments", get), portico.post("/api/appointments", post), portico.patch("/api/appointments/{id}", patch), portico.delete("/api/appointments/{id}", delete) };
    fn get(s: *Session, a: Arena, c: Cookie) portico.Error!Reply {
        return list(s, a, c, service.listAppointments);
    }
    fn post(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, b: Body) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return created(a, service.addAppointment(s, a.allocator, user, b.value) catch |e| return reply.map(e));
    }
    fn patch(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, id: Id, b: Body) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return reply.json(a.allocator, service.patchAppointment(s, a.allocator, user, id.value, b.value) catch |e| return reply.map(e));
    }
    fn delete(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, id: Id) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        service.deleteAppointment(s, user, id.value) catch |e| return reply.map(e);
        return reply.empty;
    }
};

pub const Entries = struct {
    pub const routes = .{ portico.get("/api/entries", get), portico.post("/api/entries", post), portico.patch("/api/entries/{id}", patch), portico.delete("/api/entries/{id}", delete), portico.get("/api/entries/{id}/attachment", download) };
    fn get(s: *Session, a: Arena, c: Cookie, q: portico.Query(struct { kind: []const u8 })) portico.Error!Reply {
        const user = try s.require(c.value, a.allocator);
        if (!service.validKind(q.value.kind)) return error.BadRequest;
        const rows = blk: {
            var tx = s.db.source.begin() catch |e| return reply.map(e);
            defer tx.deinit();
            break :blk service.listEntries(&tx, a.allocator, user, q.value.kind) catch |e| return reply.map(e);
        };
        return reply.json(a.allocator, rows);
    }
    fn post(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, b: Body) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return created(a, service.addEntry(s, a.allocator, user, b.value) catch |e| return reply.map(e));
    }
    fn patch(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, id: Id, b: Body) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return reply.json(a.allocator, service.patchEntry(s, a.allocator, user, id.value, b.value) catch |e| return reply.map(e));
    }
    fn delete(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, id: Id) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        service.deleteEntry(s, user, id.value) catch |e| return reply.map(e);
        return reply.empty;
    }
    fn download(s: *Session, a: Arena, c: Cookie, id: Id) portico.Error!Reply {
        const user = try s.require(c.value, a.allocator);
        const item = blk: {
            var tx = s.db.source.begin() catch |e| return reply.map(e);
            defer tx.deinit();
            break :blk service.getAttachment(&tx, a.allocator, user, id.value) catch |e| return reply.map(e);
        } orelse return error.NotFound;
        const prefix = "attachment; filename=\"attachment\"; filename*=UTF-8''";
        const buffer = try a.allocator.alloc(u8, prefix.len + item.name.len * 3);
        @memcpy(buffer[0..prefix.len], prefix);
        var n: usize = prefix.len;
        for (item.name) |byte| {
            if (std.ascii.isAlphanumeric(byte) or std.mem.indexOfScalar(u8, "-._~", byte) != null) {
                buffer[n] = byte;
                n += 1;
            } else {
                buffer[n] = '%';
                buffer[n + 1] = "0123456789ABCDEF"[byte >> 4];
                buffer[n + 2] = "0123456789ABCDEF"[byte & 15];
                n += 3;
            }
        }
        return .{ .body = item.data, .content_type = "application/octet-stream", .disposition = buffer[0..n] };
    }
};

pub const Messages = struct {
    pub const routes = .{ portico.get("/api/messages", get), portico.post("/api/messages", post), portico.put("/api/messages/{id}/like", like) };
    fn get(s: *Session, a: Arena, c: Cookie) portico.Error!Reply {
        return list(s, a, c, service.listMessages);
    }
    fn post(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, b: portico.Json(struct { text: []const u8 })) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return created(a, service.addMessage(s, a.allocator, user, b.value.text) catch |e| return reply.map(e));
    }
    fn like(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, id: Id, b: portico.Json(struct { liked: bool })) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return reply.json(a.allocator, service.setLike(s, a.allocator, user, id.value, b.value.liked) catch |e| return reply.map(e));
    }
};

pub const Settings = struct {
    pub const routes = .{ portico.get("/api/settings", get), portico.put("/api/settings", put) };
    fn get(s: *Session, a: Arena, c: Cookie) portico.Error!Reply {
        return list(s, a, c, service.getSettings);
    }
    fn put(s: *Session, a: Arena, c: Cookie, o: Origin, h: Host, b: portico.Json(service.Settings)) portico.Error!Reply {
        const user = try s.writeUser(c.value, o.value, h.value, a.allocator);
        return reply.json(a.allocator, service.saveSettings(s, user, b.value) catch |e| return reply.map(e));
    }
};

fn list(s: *Session, a: Arena, c: Cookie, comptime query: anytype) portico.Error!Reply {
    const user = try s.require(c.value, a.allocator);
    const data = blk: {
        var tx = s.db.source.begin() catch |e| return reply.map(e);
        defer tx.deinit();
        break :blk query(&tx, a.allocator, user) catch |e| return reply.map(e);
    };
    return reply.json(a.allocator, data);
}
fn created(a: Arena, value: anytype) portico.Error!Reply {
    var result = try reply.json(a.allocator, value);
    result.status = .created;
    return result;
}
