//! 领域对象（模块 `domain`）：各层之间传递的数据结构。无依赖。
//!
//!   entity/  DO：与存储对应
//!   dto/     入参
//!   vo/      出参
//!   query/   查询条件
const core = @import("core");
pub const entity = @import("entity/user.zig");
pub const dto = @import("dto/user_dto.zig");
pub const vo = @import("vo/user_vo.zig");
pub const query = @import("query/user_query.zig");

pub const User = entity.User;
pub const UserId = entity.UserId;
pub const PasswordHash = entity.PasswordHash;
pub const UserCreateDto = dto.UserCreateDto;
pub const UserVo = vo.UserVo;
pub const UserPageVo = vo.UserPageVo;
pub const UserPageQuery = query.UserPageQuery;
pub const PageQuery = core.PageQuery;
pub const PageResult = core.PageResult;
