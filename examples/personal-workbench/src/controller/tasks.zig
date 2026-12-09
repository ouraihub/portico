const std = @import("std");
const portico = @import("portico");
const tasks = @import("../service/tasks.zig");
const Session = @import("../service/session.zig").Session;
const response = @import("reply.zig");
const Reply = response.Reply;
const Cookie = portico.Header("cookie");
const Origin = portico.Header("origin");
const Host = portico.Header("host");
const Arena = portico.RequestArena;
const Id = portico.Path([]const u8);
const Body = portico.Json(std.json.Value);

pub const Tasks = struct {
    pub const routes = .{
        portico.get("/api/tasks", get),
        portico.post("/api/tasks", post),
        portico.patch("/api/tasks/batch-status", batch),
        portico.patch("/api/tasks/{id}", patch),
        portico.delete("/api/tasks/{id}", delete),
        portico.put("/api/tasks/{id}/reminder-ack", acknowledge),
    };

    fn get(s: *Session, a: Arena, cookie: Cookie) portico.Error!Reply {
        const user = try s.require(cookie.value, a.allocator);
        const items = tasks.listTasks(s, a.allocator, user) catch |err| return response.map(err);
        return response.json(a.allocator, items);
    }

    fn post(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: Body) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        const item = tasks.createTask(s, a.allocator, user, body.value) catch |err| return response.map(err);
        return created(a, item);
    }

    fn patch(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, id: Id, body: Body) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        const item = tasks.patchTask(s, a.allocator, user, id.value, body.value) catch |err| return response.map(err);
        return response.json(a.allocator, item);
    }

    fn delete(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, id: Id) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        tasks.deleteTask(s, user, id.value) catch |err| return response.map(err);
        return response.empty;
    }

    fn acknowledge(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, id: Id, body: portico.Json(struct { version: i64, at: i64 })) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        tasks.acknowledgeReminder(s, a.allocator, user, id.value, body.value.version, body.value.at) catch |err| return response.map(err);
        return response.empty;
    }

    fn batch(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: Body) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        const items = tasks.batchStatus(s, a.allocator, user, body.value) catch |err| return response.map(err);
        return response.json(a.allocator, items);
    }
};

pub const Projects = struct {
    pub const routes = .{
        portico.get("/api/projects", get),
        portico.post("/api/projects", post),
        portico.patch("/api/projects/{id}", patch),
        portico.delete("/api/projects/{id}", delete),
    };

    fn get(s: *Session, a: Arena, cookie: Cookie) portico.Error!Reply {
        return list(s, a, cookie, tasks.listProjects);
    }

    fn post(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, body: Body) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        const item = tasks.createProject(s, a.allocator, user, body.value) catch |err| return response.map(err);
        return created(a, item);
    }

    fn patch(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, id: Id, body: Body) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        const item = tasks.patchProject(s, a.allocator, user, id.value, body.value) catch |err| return response.map(err);
        return response.json(a.allocator, item);
    }

    fn delete(s: *Session, a: Arena, cookie: Cookie, origin: Origin, host: Host, id: Id) portico.Error!Reply {
        const user = try s.writeUser(cookie.value, origin.value, host.value, a.allocator);
        tasks.deleteProject(s, user, id.value) catch |err| return response.map(err);
        return response.empty;
    }
};

fn created(a: Arena, item: anytype) portico.Error!Reply {
    var reply = try response.json(a.allocator, item);
    reply.status = .created;
    return reply;
}

fn list(s: *Session, a: Arena, cookie: Cookie, comptime query: anytype) portico.Error!Reply {
    const user = try s.require(cookie.value, a.allocator);
    const items = blk: {
        const conn = s.db.lock();
        defer s.db.unlock();
        break :blk query(conn, a.allocator, user) catch |err| return response.map(err);
    };
    return response.json(a.allocator, items);
}
