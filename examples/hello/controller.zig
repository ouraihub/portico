//! web 层：路由与响应。
const portico = @import("portico");

pub const Greeting = struct {
    message: []const u8,
};

pub const HelloController = struct {
    pub const routes = .{
        portico.get("/", index),
    };

    fn index() portico.json(Greeting) {
        return .{ .value = .{ .message = "hello" } };
    }
};
