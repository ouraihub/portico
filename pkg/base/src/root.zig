//! 基础层：不依赖上层，只依赖 std。
//!
//! 提供跨模块共用的最小能力：编译期选项、关闭信号与排空协调。
//! 这一层不包含 HTTP 语义，也不持有连接。

pub const options = @import("options.zig");
pub const shutdown = @import("shutdown.zig");
pub const retry = @import("retry.zig").retry;
pub const parallel = @import("parallel.zig");

/// 路径参数。router 与 extract 层共用，避免两份定义导致类型不兼容。
pub const Param = struct { name: []const u8, value: []const u8 };

pub const Options = options.Options;
pub const Shutdown = shutdown.Shutdown;
