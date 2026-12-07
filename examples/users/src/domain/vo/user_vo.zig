//! User VO（出参）。没有 password_hash。
const domain = @import("../entity/user.zig");
const core = @import("core");

pub const UserVo = struct {
    id: domain.UserId,
    name: []const u8,
    email: []const u8,
    pub fn from(u: domain.User) UserVo {
        return .{ .id = u.id, .name = u.name, .email = u.email };
    }
};

pub const UserPageVo = core.PageResult(UserVo);
