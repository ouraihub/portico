//! 用户页面路由：调用 Service，将结果转成视图输入或跳转。
const std = @import("std");
const domain = @import("domain");
const portico = @import("portico");
const form = @import("user_form.zig");
const user_list = @import("user_list.zig");
const view = @import("users_view");

const PageResponse = struct {
    status: portico.Status = .ok,
    content: union(enum) {
        list: view.List,
        confirmation: view.Confirmation,
        redirect: portico.SeeOther,
    },

    pub fn write(self: @This(), writer: anytype) !void {
        writer.status = self.status;
        writer.cache_control = "no-store";
        switch (self.content) {
            .redirect => |redirect| try redirect.write(writer),
            .list => |props| {
                writer.content_type = portico.Html(.ok).content_type;
                try view.render(writer, props);
            },
            .confirmation => |props| {
                writer.content_type = portico.Html(.ok).content_type;
                try view.renderConfirmation(writer, props);
            },
        }
    }
};

/// 用户页面读写与 JSON API 共用 Service，不经 HTTP 回调 API。
pub fn UserPageController(comptime Service: type) type {
    return struct {
        pub const routes = .{
            portico.get("/users", show),
            portico.get("/users/assets/users.css", portico.Embedded("text/css; charset=utf-8", view.assets.stylesheet).serve),
            portico.get("/users/assets/tokens.css", portico.Embedded("text/css; charset=utf-8", view.assets.tokens).serve),
            portico.get("/users/assets/theme.js", portico.Embedded("text/javascript; charset=utf-8", view.assets.theme_script).serve),
            portico.get("/users/assets/users-components.js", portico.Embedded("text/javascript; charset=utf-8", view.assets.components).serve),
            portico.get("/users/assets/users-component-licenses.txt", portico.Embedded("text/plain; charset=utf-8", view.assets.component_licenses).serve),
            portico.post("/users", register),
            portico.get("/users/{id}/delete", confirmDelete),
            portico.post("/users/{id}/delete", delete),
        };

        fn show(
            svc: *Service,
            query: portico.Query(domain.UserPageQuery),
            notice: portico.Query(struct { result: ?view.Notice = null }),
            arena: portico.RequestArena,
        ) !PageResponse {
            return .{ .content = .{ .list = .{
                .page = try user_list.load(svc, query.value, arena.allocator),
                .notice = notice.value.result,
            } } };
        }

        fn register(
            svc: *Service,
            _: form.SameOrigin,
            validation: portico.Validation,
            arena: portico.RequestArena,
            body: form.Register,
        ) !PageResponse {
            var redirect = try portico.SeeOther.init("/users?result=registered");
            redirect.cache_control = "no-store";
            const dto: domain.UserCreateDto = .{
                .name = body.value.name,
                .email = body.value.email,
                .password = body.value.password,
            };
            _ = svc.register(dto, validation.errors) catch |err| switch (err) {
                error.ValidationFailed, error.DuplicateEmail => {
                    const entry = Service.error_catalog.lookup(err).?;
                    var fields: view.RegistrationForm = .{ .name = dto.name, .email = dto.email };
                    for (validation.errors.slice()) |issue| {
                        if (std.mem.eql(u8, issue.field, "name")) fields.name_error = issue.message;
                        if (std.mem.eql(u8, issue.field, "email")) fields.email_error = issue.message;
                        if (std.mem.eql(u8, issue.field, "password")) fields.password_error = issue.message;
                    }
                    if (err == error.DuplicateEmail) fields.email_error = entry.message;
                    return .{ .status = entry.status, .content = .{ .list = .{
                        .page = try user_list.load(svc, .{}, arena.allocator),
                        .form = fields,
                    } } };
                },
                else => return err,
            };
            return .{ .status = .see_other, .content = .{ .redirect = redirect } };
        }

        fn confirmDelete(
            svc: *Service,
            id: portico.Path(domain.UserId),
            query: portico.Query(domain.UserPageQuery),
            arena: portico.RequestArena,
        ) !PageResponse {
            const user: ?domain.User = svc.getById(id.value, arena.allocator) catch |err| switch (err) {
                error.UserNotFound => null,
                else => return err,
            };
            return confirmation(id.value, query.value.normalized(), if (user) |u| domain.UserVo.from(u) else null);
        }

        fn delete(
            svc: *Service,
            _: form.SameOrigin,
            id: portico.Path(domain.UserId),
            query: portico.Query(domain.UserPageQuery),
            arena: portico.RequestArena,
        ) !PageResponse {
            const page = query.value.normalized();
            const location = try std.fmt.allocPrint(
                arena.allocator,
                "/users?page={d}&page_size={d}&result=deleted",
                .{ page.page, page.page_size },
            );
            var redirect = try portico.SeeOther.init(location);
            redirect.cache_control = "no-store";
            svc.deleteById(id.value) catch |err| switch (err) {
                error.UserNotFound => return confirmation(id.value, page, null),
                else => return err,
            };
            return .{ .status = .see_other, .content = .{ .redirect = redirect } };
        }

        fn confirmation(id: domain.UserId, query: domain.UserPageQuery, user: ?domain.UserVo) PageResponse {
            return .{
                .status = if (user != null) .ok else Service.error_catalog.lookup(error.UserNotFound).?.status,
                .content = .{ .confirmation = .{ .id = id, .query = query, .user = user } },
            };
        }
    };
}
