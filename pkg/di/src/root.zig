//! 依赖注入：编译期容器。
//!
//! 依赖方向：di → std。不依赖 server/router/app。

pub const container = @import("container.zig");
pub const Allocator = container.Allocator;
pub const Container = container.Container;
pub const Logger = container.Logger;
pub const EmptyConfig = container.EmptyConfig;
