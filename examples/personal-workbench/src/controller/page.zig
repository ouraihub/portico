const portico = @import("portico");
const Session = @import("../service/session.zig").Session;
const Reply = @import("reply.zig").Reply;
const css = "text/css; charset=utf-8";

pub const Pages = struct {
    pub const routes = .{
        portico.get("/", index),
        portico.get("/login", page),
        portico.get("/register", page),
        portico.get("/personal-workbench", workbench),
        portico.get("/assets/tokens.css", portico.Embedded(css, @embedFile("../assets/tokens.css")).serve),
        portico.get("/assets/app.css", portico.Embedded(css, @embedFile("../assets/app.css")).serve),
        portico.get("/assets/app.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("../assets/app.js")).serve),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("../assets/licenses.txt")).serve),
    };

    fn index() portico.Error!portico.SeeOther {
        return portico.SeeOther.init("/personal-workbench");
    }

    fn page() Reply {
        return .{ .body = @embedFile("../workbench.html"), .content_type = "text/html; charset=utf-8" };
    }

    fn workbench(session: *Session, arena: portico.RequestArena, cookie: portico.Header("cookie")) portico.Error!Reply {
        _ = session.require(cookie.value, arena.allocator) catch |err| switch (err) {
            error.Unauthorized => return .{ .status = .see_other, .location = "/login", .content_type = null },
            else => return err,
        };
        return page();
    }
};
