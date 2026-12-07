//! 路由层：路径模板解析与匹配、路由声明收集、冲突检测。
//!
//! 依赖方向：router → std（不依赖 server/app）。这一层是纯函数与编译期逻辑，
//! 可以脱离 I/O 单测。
//!
//! 路径语法：
//!   /users            字面段
//!   /users/{id}       单段参数
//!   /files/{*path}    尾部捕获，只能是最后一段
//!
//! 归一化规则：前导与重复 `/` 合并，尾随 `/` 忽略。
//! 因此 `/health` 与 `/health/` 等价，`//a//b` 与 `/a/b` 等价。

pub const pattern = @import("pattern.zig");
pub const declaration = @import("declaration.zig");
pub const table = @import("table.zig");

/// 路径模板中的一段。
pub const Segment = pattern.Segment;
/// 编译期切分模板。
pub const parsePattern = pattern.parsePattern;
/// 单个模板的匹配结果。
pub const PatternMatch = pattern.Match;

/// 路由表：按 method + path 查询。
pub const Table = table.Table;
/// 路由表匹配结果（区分 found / 405 / 404）。
pub const Match = table.Match;
pub const MatchKind = table.MatchKind;

test {
    _ = pattern;
    _ = declaration;
    _ = table;
}
