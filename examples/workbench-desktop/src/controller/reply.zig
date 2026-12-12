const std = @import("std");
const portico = @import("portico");

pub const Reply = struct {
    body: []const u8 = "",
    status: portico.Status = .ok,
    content_type: ?[]const u8 = "application/json",
    cookie: ?[]const u8 = null,
    disposition: ?[]const u8 = null,
    location: ?[]const u8 = null,
    document_policy: ?[]const u8 = null,

    pub fn write(self: Reply, writer: *portico.ResponseWriter) !void {
        var headers: [5]std.http.Header = undefined;
        var n: usize = 0;
        if (self.document_policy) |value| {
            headers[n] = .{ .name = "content-security-policy", .value = value };
            n += 1;
            headers[n] = .{ .name = "referrer-policy", .value = "no-referrer" };
            n += 1;
        }
        if (self.cookie) |value| {
            headers[n] = .{ .name = "set-cookie", .value = value };
            n += 1;
        }
        if (self.disposition) |value| {
            headers[n] = .{ .name = "content-disposition", .value = value };
            n += 1;
            headers[n] = .{ .name = "x-content-type-options", .value = "nosniff" };
            n += 1;
        }
        writer.extra_headers = if (n == 0) &.{} else try writer.allocator.dupe(std.http.Header, headers[0..n]);
        writer.status = self.status;
        writer.content_type = self.content_type;
        writer.location = self.location;
        writer.cache_control = "no-store";
        writer.borrowed_body = self.body;
    }
};

pub const empty: Reply = .{ .status = .no_content, .content_type = null };

pub fn json(arena: std.mem.Allocator, value: anytype) portico.Error!Reply {
    return .{ .body = try std.json.Stringify.valueAlloc(arena, .{ .data = value }, .{}) };
}

pub fn map(err: anyerror) portico.Error {
    return switch (err) {
        error.OutOfMemory => error.OutOfMemory,
        error.BadRequest, error.InvalidInput, error.InvalidCharacter, error.InvalidPadding => error.BadRequest,
        error.UnprocessableEntity => error.UnprocessableEntity,
        error.NotFound => error.NotFound,
        error.Unauthorized => error.Unauthorized,
        error.Forbidden => error.Forbidden,
        error.Conflict, error.Constraint => error.Conflict,
        error.TooManyRequests => error.TooManyRequests,
        error.Busy, error.PoolExhausted, error.ConnectionError, error.ServiceUnavailable => error.ServiceUnavailable,
        error.PayloadTooLarge => error.PayloadTooLarge,
        else => error.Internal,
    };
}
