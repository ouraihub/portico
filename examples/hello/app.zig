//! 组合根：声明控制器与应用规格。
const portico = @import("portico");
const controller = @import("src/controller/hello_controller.zig");

const spec: portico.Spec = .{};

pub const App = portico.App(spec, portico.collectRoutes(spec, &.{controller.HelloController}));
