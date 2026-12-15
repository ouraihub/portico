//! User 业务错误码表：Service/DAO 只返回错误，Controller 不负责 HTTP 映射。
const core = @import("core");

pub const ValidationError = error{ InvalidName, InvalidEmail, WeakPassword };
pub const DaoError = error{ DuplicateEmail, OutOfMemory, DatabaseError };
/// `OutOfMemory` 不在表内：它由框架内置映射（5000），业务表不能与之同名。
pub const ServiceError = error{ ValidationFailed, UserNotFound, DuplicateEmail, InvalidName, InvalidEmail, WeakPassword, OutOfMemory, DatabaseError };

/// 业务错误码不与框架 44xx/50xx 冲突。
pub const catalog = core.ErrorCatalog(ServiceError, .{
    .ValidationFailed = .{ .code = 2010, .status = .unprocessable_entity, .message = "参数校验失败" },
    .UserNotFound = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
    .DuplicateEmail = .{ .code = 2002, .status = .conflict, .message = "邮箱已注册" },
    .InvalidName = .{ .code = 2011, .status = .unprocessable_entity, .message = "姓名格式不正确" },
    .InvalidEmail = .{ .code = 2012, .status = .unprocessable_entity, .message = "邮箱格式不正确" },
    .WeakPassword = .{ .code = 2013, .status = .unprocessable_entity, .message = "密码长度不足" },
    .DatabaseError = .{ .code = 6001, .status = .internal_server_error, .message = "数据库操作失败" },
});
