//! 进程入口：只负责启动。
//!
//!   zig build run-hello
//!   curl -s localhost:8080/        ->  {"message":"hello"}
//!
//! 分层、依赖注入、外部化配置的完整写法见 `examples/users`。
const std = @import("std");
const hello = @import("hello_app");

pub fn main(init: std.process.Init) !void {
    var app = try hello.App.init(init, .{});
    defer app.deinit();
    try app.run();
}
