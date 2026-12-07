//! DO（数据对象）：与存储结构一一对应，经 DAO 层向上传递。
//! 只有数据，没有行为；`password_hash` 只在 service 与 dao 之间流动。

pub const UserId = u64;

/// SHA-256 十六进制摘要。
pub const PasswordHash = [64]u8;

pub const User = struct {
    id: UserId,
    name: []const u8,
    email: []const u8,
    password_hash: PasswordHash,
};
