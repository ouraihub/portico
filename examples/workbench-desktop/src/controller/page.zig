const portico = @import("portico");
const Reply = @import("reply.zig").Reply;
const Session = @import("../service/session.zig").Session;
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
        portico.get("/assets/bridge.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("../assets/bridge.js")).serve),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("../assets/licenses.txt")).serve),
    };

    fn index() portico.Error!portico.SeeOther {
        return portico.SeeOther.init("/personal-workbench");
    }

    fn workbench(s: *Session, a: portico.RequestArena, cookie: Session.Cookie, host: portico.Header("host")) portico.Error!Reply {
        // WebView2 rejects redirects, and ordinary loopback browsers share its Host.
        // The loopback shell checks the session before mounting the workbench.
        if (!s.isLan(host.value)) return page();
        _ = s.require(cookie.value, a.allocator) catch |err| switch (err) {
            error.Unauthorized => return .{ .status = .see_other, .location = "/login", .content_type = null },
            else => return err,
        };
        return page();
    }

    fn page() Reply {
        return .{
            .body = @embedFile("../workbench.html"),
            .content_type = "text/html; charset=utf-8",
            .document_policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " ++
                "img-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
        };
    }
};
