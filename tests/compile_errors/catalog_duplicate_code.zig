// expect-error: is used by both
const core = @import("core");
const response = @import("response");

const A = core.ErrorCatalog(error{UserNotFound}, .{
    .UserNotFound = .{ .code = 2001, .status = .not_found, .message = "a" },
});
const B = core.ErrorCatalog(error{OrderNotFound}, .{
    .OrderNotFound = .{ .code = 2001, .status = .not_found, .message = "b" },
});

pub fn main() void {
    core.assertUniqueCodes(response.builtin, &.{ A, B });
}
