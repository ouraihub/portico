//! Web 层：路由、参数绑定、DTO/VO 转换。不写业务规则，不映射业务错误。
const portico = @import("portico");
const domain = @import("domain");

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

        fn getById(svc: *Service, id: portico.Path(domain.UserId)) !portico.json(domain.UserVo) {
            const user = try svc.getById(id.value);
            return .{ .value = domain.UserVo.from(user) };
        }

        fn page(
            svc: *Service,
            q: portico.Query(domain.UserPageQuery),
            arena: portico.RequestArena,
        ) !portico.json(domain.UserPageVo) {
            const query = q.value.normalized();
            const rows = try arena.allocator.alloc(domain.User, query.page_size);
            const result = svc.page(query, rows);
            return .{ .value = result.map(domain.UserVo, arena.allocator, domain.UserVo.from) catch return error.OutOfMemory };
        }

        fn deleteById(svc: *Service, id: portico.Path(domain.UserId)) !portico.NoContent {
            try svc.deleteById(id.value);
            return .{};
        }
    };
}
