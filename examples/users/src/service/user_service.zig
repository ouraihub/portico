//! Service 层：业务编排。只依赖 domain、dao contract、core，不依赖 portico。
const std = @import("std");
const domain = @import("domain");
const core = @import("core");
const user_error = @import("user_error");
const user_dao = @import("user_dao");
/// 校验规则，供单测与上层复用。
pub const rules = @import("user_rules.zig");

pub const Error = user_error.ServiceError;
pub const catalog = user_error.catalog;

pub fn UserService(comptime Dao: type) type {
    comptime user_dao.assertImpl(Dao);
    return struct {
        const Self = @This();
        pub const Error = user_error.ServiceError;
        pub const error_catalog = user_error.catalog;
        dao: *Dao,

        pub fn init(dao: *Dao) Self {
            return .{ .dao = dao };
        }

        pub fn register(self: *Self, dto: domain.UserCreateDto, validation: *core.ValidationErrors) user_error.ServiceError!domain.User {
            const name = rules.normalizeName(dto.name, validation);
            rules.validateEmail(dto.email, validation);
            rules.validatePassword(dto.password, validation);
            if (!validation.isEmpty()) return error.ValidationFailed;

            return self.dao.insert(.{
                .name = name,
                .email = dto.email,
                .password_hash = rules.hashPassword(dto.password),
            });
        }

        /// 命中时返回请求级快照，不借用 DAO 记录。
        pub fn getById(self: *Self, id: domain.UserId, arena: std.mem.Allocator) Self.Error!domain.User {
            return (try self.dao.findById(id, arena)) orelse error.UserNotFound;
        }

        /// 返回独立的分页快照；字符串分配在调用方的 arena 中。
        pub fn page(
            self: *Self,
            q: core.PageQuery,
            out: []domain.User,
            arena: std.mem.Allocator,
        ) std.mem.Allocator.Error!core.PageResult(domain.User) {
            return self.dao.page(q, out, arena);
        }

        pub fn deleteById(self: *Self, id: domain.UserId) user_error.ServiceError!void {
            const deleted = self.dao.deleteById(id) catch |err| switch (err) {
                error.DatabaseError => return error.DatabaseError,
                else => return error.DatabaseError,
            };
            if (!deleted) return error.UserNotFound;
        }
    };
}
