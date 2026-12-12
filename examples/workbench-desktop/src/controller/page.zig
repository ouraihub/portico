const portico = @import("portico");
const Reply = @import("reply.zig").Reply;
const css = "text/css; charset=utf-8";

pub const Pages = struct {
    pub const routes = .{
        portico.get("/", index),
        portico.get("/login", page),
        portico.get("/register", page),
        portico.get("/personal-workbench", page),
        portico.get("/assets/tokens.css", portico.Embedded(css, @embedFile("../assets/tokens.css")).serve),
        portico.get("/assets/app.css", portico.Embedded(css, @embedFile("../assets/app.css")).serve),
        portico.get("/assets/app.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("../assets/app.js")).serve),
        portico.get("/assets/bridge.js", portico.Embedded("text/javascript; charset=utf-8", @embedFile("../assets/bridge.js")).serve),
        portico.get("/assets/licenses.txt", portico.Embedded("text/plain; charset=utf-8", @embedFile("../assets/licenses.txt")).serve),
    };

    fn index() portico.Error!portico.SeeOther {
        return portico.SeeOther.init("/personal-workbench");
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
