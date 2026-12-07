//! web 层：路由声明、DTO 转换、业务错误到 HTTP 语义的映射。
//!
//! 只依赖 `portico`、`user_service` 与本层 DTO；不知道仓储实现是什么。
//! 具体的服务类型由组合根（app.zig）传入。
const std = @import("std");
const portico = @import("portico");
const service = @import("user_service");
const dto = @import("dto.zig");

pub fn UserController(comptime Service: type) type {
    return struct {
        pub const prefix = "/api/users";
        pub const routes = .{
            portico.post("", create),
            portico.get("", list),
            portico.get("/{id}", show),
            portico.delete("/{id}", remove),
        };

        fn create(
            svc: *Service,
            body: portico.Json(dto.CreateUserRequest),
        ) portico.Error!portico.Created(portico.json(dto.UserResponse)) {
            const user = svc.register(.{
                .name = body.value.name,
                .email = body.value.email,
                .password = body.value.password,
            }) catch |err| return mapError(err);
            return .{ .value = .{ .value = dto.UserResponse.from(user) } };
        }

        fn show(svc: *Service, id: portico.Path(service.UserId)) portico.Error!portico.json(dto.UserResponse) {
            const user = svc.get(id.value) catch |err| return mapError(err);
            return .{ .value = dto.UserResponse.from(user) };
        }

        fn list(
            svc: *Service,
            q: portico.Query(dto.ListQuery),
            arena: portico.RequestArena,
        ) portico.Error!portico.json(dto.UserListResponse) {
            const limit = @min(q.value.limit, dto.max_page_size);
            const users = try arena.allocator.alloc(service.User, limit);
            const n = svc.list(q.value.offset, users);

            const items = try arena.allocator.alloc(dto.UserResponse, n);
            for (users[0..n], items) |u, *item| item.* = dto.UserResponse.from(u);

            return .{ .value = .{ .items = items, .offset = q.value.offset, .count = n } };
        }

        fn remove(svc: *Service, id: portico.Path(service.UserId)) portico.Error!portico.NoContent {
            svc.remove(id.value) catch |err| return mapError(err);
            return .{};
        }
    };
}

/// 穷举映射：service 新增错误时这里编译失败，强制补上 HTTP 语义。
fn mapError(err: service.Error) portico.Error {
    return switch (err) {
        error.DuplicateEmail => error.Conflict,
        error.InvalidName, error.InvalidEmail, error.WeakPassword => error.UnprocessableEntity,
        error.NotFound => error.NotFound,
        error.OutOfMemory => error.OutOfMemory,
    };
}

test "every service error has an HTTP mapping" {
    const testing = std.testing;
    try testing.expectEqual(error.Conflict, mapError(error.DuplicateEmail));
    try testing.expectEqual(error.UnprocessableEntity, mapError(error.InvalidEmail));
    try testing.expectEqual(error.NotFound, mapError(error.NotFound));
}
