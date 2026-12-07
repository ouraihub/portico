const std = @import("std");
const context = @import("context.zig");
const response = @import("response");

pub const Error = response.Error;
pub const Context = context.Context;
pub const Next = context.Next;
pub const TraceStorage = context.TraceStorage;

pub const TraceId = struct {
    pub fn around(ctx: *Context, next: Next) Error!void {
        const storage = ctx.trace_storage orelse return next(ctx);
        std.Io.random(ctx.io, &storage.bytes);
        _ = std.fmt.bufPrint(&storage.hex, "{x}", .{storage.bytes}) catch {};
        storage.set = true;
        return next(ctx);
    }
    pub fn get(ctx: *const Context) []const u8 {
        const storage = ctx.trace_storage orelse return "";
        if (!storage.set) return "";
        return storage.hex[0..32];
    }
};

pub const AccessLog = struct {
    pub const sink: *const fn (entry: Entry) void = defaultSink;
    pub const Entry = struct { method: std.http.Method, template: []const u8, elapsed_ms: i64, error_name: []const u8 };
    pub fn around(ctx: *Context, next: Next) Error!void {
        const start = std.Io.Clock.Timestamp.now(ctx.io, .awake);
        const result = next(ctx);
        const elapsed = start.durationTo(std.Io.Clock.Timestamp.now(ctx.io, .awake));
        sink(.{ .method = ctx.method, .template = ctx.template, .elapsed_ms = elapsed.raw.toMilliseconds(), .error_name = if (result) |_| "" else |e| @errorName(e) });
        return result;
    }
    fn defaultSink(entry: Entry) void {
        std.debug.print("access {s} {s} {d}ms {s}\n", .{ @tagName(entry.method), entry.template, entry.elapsed_ms, entry.error_name });
    }
};

pub const Recover = struct {
    pub fn around(ctx: *Context, next: Next) Error!void {
        next(ctx) catch |err| switch (err) {
            error.BadRequest, error.Unauthorized, error.Forbidden, error.NotFound, error.MethodNotAllowed, error.Conflict, error.PayloadTooLarge, error.UnsupportedMediaType, error.UnprocessableEntity, error.TooManyRequests, error.NotImplemented, error.ServiceUnavailable, error.OutOfMemory, error.Internal => return err,
        };
    }
};
