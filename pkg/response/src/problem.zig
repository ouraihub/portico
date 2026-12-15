const std = @import("std");
const core = @import("core");
const errors = @import("errors.zig");

pub const max_error_body: usize = 4096;

pub fn writeProblem(req: *std.http.Server.Request, entry: core.ErrorEntry, trace_id: []const u8, fields: []const core.FieldError, extra: []const std.http.Header, buf: []u8) void {
    sendProblem(req, entry, trace_id, fields, extra, buf) catch {
        req.head.keep_alive = false;
    };
}

/// 写入错误响应并将提交失败交给调用方处理。
pub fn sendProblem(req: *std.http.Server.Request, entry: core.ErrorEntry, trace_id: []const u8, fields: []const core.FieldError, extra: []const std.http.Header, buf: []u8) std.http.Server.Request.ExpectContinueError!void {
    const full: core.ErrorResponse = .{ .code = entry.code, .message = entry.message, .trace_id = trace_id, .errors = if (fields.len > 0) fields else null };
    const body = renderProblem(full, buf) orelse blk: {
        var bare = full;
        bare.errors = null;
        break :blk renderProblem(bare, buf) orelse "{}";
    };
    var headers: [4]std.http.Header = undefined;
    var n: usize = 0;
    headers[n] = .{ .name = "content-type", .value = "application/json" };
    n += 1;
    if (trace_id.len > 0) {
        headers[n] = .{ .name = "x-trace-id", .value = trace_id };
        n += 1;
    }
    for (extra[0..@min(extra.len, headers.len - n)]) |h| {
        headers[n] = h;
        n += 1;
    }
    return req.respond(body, .{ .status = entry.status, .keep_alive = req.head.keep_alive, .extra_headers = headers[0..n] });
}

pub fn writeError(req: *std.http.Server.Request, err: errors.Error, trace_id: []const u8, buf: []u8) void {
    writeProblem(req, errors.entryOf(err), trace_id, &.{}, &.{}, buf);
}

fn renderProblem(body: core.ErrorResponse, buf: []u8) ?[]const u8 {
    var w: std.Io.Writer = .fixed(buf);
    w.print("{f}", .{std.json.fmt(body, .{ .emit_null_optional_fields = false })}) catch return null;
    return w.buffered();
}
