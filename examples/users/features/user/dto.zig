//! web 层 DTO：请求体、响应体、查询参数。
//!
//! 响应类型里没有 `password_hash` 字段：不是「记得过滤」，而是类型上不存在，
//! 因此不可能被序列化出去。
const domain = @import("user_domain");

pub const CreateUserRequest = struct {
    name: []const u8,
    email: []const u8,
    password: []const u8,
};

pub const UserResponse = struct {
    id: domain.UserId,
    name: []const u8,
    email: []const u8,

    pub fn from(u: domain.User) UserResponse {
        return .{ .id = u.id, .name = u.name, .email = u.email };
    }
};

pub const ListQuery = struct {
    offset: u32 = 0,
    limit: u32 = 20,
};

pub const UserListResponse = struct {
    items: []const UserResponse,
    offset: u32,
    count: usize,
};

/// 单页上限：防止 `?limit=1000000` 让一次请求分配过多内存。
pub const max_page_size = 100;
