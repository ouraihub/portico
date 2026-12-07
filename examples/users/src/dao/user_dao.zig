//! DAO 接口：Service 只依赖这个契约，不依赖具体实现。
const core = @import("core");
const domain = @import("domain");
const user_error = @import("user_error");

pub const NewUser = struct {
    name: []const u8,
    email: []const u8,
    password_hash: domain.PasswordHash,
};
pub const Error = user_error.DaoError;

/// page 返回 Entity 结果及分页元数据；DAO 不依赖 HTTP。
pub fn assertImpl(comptime Dao: type) void {
    const required = [_][]const u8{ "insert", "findById", "findByEmail", "page", "deleteById" };
    for (required) |name| if (!@hasDecl(Dao, name)) {
        @compileError("user dao " ++ @typeName(Dao) ++ " is missing `" ++ name ++ "`");
    };
    _ = core.PageResult(domain.User);
}
