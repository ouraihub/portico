// expect-error: is missing entry for `DuplicateEmail`
const core = @import("core");

const UserError = error{ UserNotFound, DuplicateEmail };
const catalog = core.ErrorCatalog(UserError, .{
    .UserNotFound = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
});

pub fn main() void {
    _ = catalog.entries;
}
