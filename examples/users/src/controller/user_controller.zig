//! Web 层：路由、参数绑定、DTO/VO 转换。不写业务规则，不映射业务错误。
const portico = @import("portico");
const domain = @import("domain");
const user_list = @import("user_list.zig");

pub fn UserController(comptime Service: type) type {
    return struct {
        pub const prefix = "/api/users";
        pub const routes = .{
            portico.post("", create),
            portico.get("", page),
            portico.get("/{id}", getById),
            portico.delete("/{id}", deleteById),
        };

        fn create(
            svc: *Service,
            validation: portico.Validation,
            body: portico.Json(domain.UserCreateDto),
        ) !portico.Created(portico.json(domain.UserVo)) {
            const user = try svc.register(body.value, validation.errors);
            return .{ .value = .{ .value = domain.UserVo.from(user) } };
        }

        fn getById(
            svc: *Service,
            id: portico.Path(domain.UserId),
            arena: portico.RequestArena,
        ) !portico.json(domain.UserVo) {
            const user = try svc.getById(id.value, arena.allocator);
            return .{ .value = domain.UserVo.from(user) };
        }

        fn page(
            svc: *Service,
            q: portico.Query(domain.UserPageQuery),
            arena: portico.RequestArena,
        ) !portico.json(domain.UserPageVo) {
            return .{ .value = try user_list.load(svc, q.value, arena.allocator) };
        }

        fn deleteById(svc: *Service, id: portico.Path(domain.UserId)) !portico.NoContent {
            try svc.deleteById(id.value);
            return .{};
        }
    };
}
