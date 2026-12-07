const std = @import("std");
const core = @import("core");

pub const Status = std.http.Status;
pub const Error = error{ BadRequest, Unauthorized, Forbidden, NotFound, MethodNotAllowed, Conflict, PayloadTooLarge, UnsupportedMediaType, UnprocessableEntity, TooManyRequests, Internal, NotImplemented, ServiceUnavailable } || std.mem.Allocator.Error;

pub const builtin = core.ErrorCatalogOpts(Error, .{
    .BadRequest = .{ .code = 4400, .status = .bad_request, .message = "bad request" },
    .Unauthorized = .{ .code = 4401, .status = .unauthorized, .message = "unauthorized" },
    .Forbidden = .{ .code = 4403, .status = .forbidden, .message = "forbidden" },
    .NotFound = .{ .code = 4404, .status = .not_found, .message = "not found" },
    .MethodNotAllowed = .{ .code = 4405, .status = .method_not_allowed, .message = "method not allowed" },
    .Conflict = .{ .code = 4409, .status = .conflict, .message = "conflict" },
    .PayloadTooLarge = .{ .code = 4413, .status = .payload_too_large, .message = "payload too large" },
    .UnsupportedMediaType = .{ .code = 4415, .status = .unsupported_media_type, .message = "unsupported media type" },
    .UnprocessableEntity = .{ .code = 4422, .status = .unprocessable_entity, .message = "unprocessable entity" },
    .TooManyRequests = .{ .code = 4429, .status = .too_many_requests, .message = "too many requests" },
    .Internal = .{ .code = 5000, .status = .internal_server_error, .message = "internal server error" },
    .NotImplemented = .{ .code = 5001, .status = .not_implemented, .message = "not implemented" },
    .ServiceUnavailable = .{ .code = 5003, .status = .service_unavailable, .message = "service unavailable" },
    .OutOfMemory = .{ .code = 5000, .status = .internal_server_error, .message = "internal server error" },
}, .{ .is_framework = true });

pub fn entryOf(err: Error) core.ErrorEntry {
    return builtin.lookup(err).?;
}
pub fn statusOf(err: Error) Status {
    return entryOf(err).status;
}

pub fn carrierOf(status: Status) Error {
    return switch (status) {
        .bad_request => error.BadRequest,
        .unauthorized => error.Unauthorized,
        .forbidden => error.Forbidden,
        .not_found => error.NotFound,
        .method_not_allowed => error.MethodNotAllowed,
        .conflict => error.Conflict,
        .payload_too_large => error.PayloadTooLarge,
        .unsupported_media_type => error.UnsupportedMediaType,
        .unprocessable_entity => error.UnprocessableEntity,
        .too_many_requests => error.TooManyRequests,
        .not_implemented => error.NotImplemented,
        .service_unavailable => error.ServiceUnavailable,
        else => error.Internal,
    };
}

pub fn isClientError(err: Error) bool {
    return switch (statusOf(err)) {
        .bad_request, .unauthorized, .forbidden, .not_found, .method_not_allowed, .conflict, .payload_too_large, .unsupported_media_type, .unprocessable_entity, .too_many_requests => true,
        else => false,
    };
}
