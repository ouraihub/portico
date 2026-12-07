// expect-error: shadows a framework built-in error
const core = @import("core");

// Zig 的错误名是全局的：业务表登记 NotFound 会被框架内置映射吃掉，永远不生效
const BadError = error{NotFound};
const catalog = core.ErrorCatalog(BadError, .{
    .NotFound = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
});

pub fn main() void {
    _ = catalog.entries;
}
