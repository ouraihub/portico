//! 服务器层：监听、连接、请求循环。
//!
//! 依赖方向：server → router → base → std。不依赖 app（组合根）。
//! 这一层不知道业务逻辑，只把每个请求交给注入的 handler。
const handler = @import("handler.zig");

pub const dispatch = @import("dispatch.zig");
pub const Dispatch = dispatch.Dispatch;

pub const Server = @import("listener.zig").Server;
pub const RequestHandler = handler.RequestHandler;
pub const FixedHandler = handler.FixedHandler;
