//! 应用层公开入口。
pub const App = @import("application.zig").App;
pub const Spec = @import("spec.zig").Spec;
pub const collectRoutes = @import("spec.zig").collectRoutes;
pub const CallInfo = @import("request_pipeline.zig").CallInfo;
