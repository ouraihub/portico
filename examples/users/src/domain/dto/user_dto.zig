//! DTO（入参）：controller 从请求体解析，原样交给 service。
//! 字段的合法性由 service 校验，DTO 不带规则。

pub const UserCreateDto = struct {
    name: []const u8,
    email: []const u8,
    password: []const u8,
};
