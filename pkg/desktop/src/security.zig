const std = @import("std");

pub const token_header = "x-portico-desktop-token";

pub const Guard = struct {
    port: u16,
    token: [64]u8,

    pub fn init(io: std.Io, port: u16) !Guard {
        var random: [32]u8 = undefined;
        defer std.crypto.secureZero(u8, &random);
        try io.randomSecure(&random);
        return .{ .port = port, .token = std.fmt.bytesToHex(random, .lower) };
    }

    pub fn check(context: *const anyopaque, req: *const std.http.Server.Request) ?std.http.Status {
        const self: *const Guard = @ptrCast(@alignCast(context));
        const target = req.head.target;
        if (!isOriginForm(target)) return .bad_request;

        var host: ?[]const u8 = null;
        var origin: ?[]const u8 = null;
        var token: ?[]const u8 = null;
        var headers = req.iterateHeaders();
        while (headers.next()) |header| {
            // Zig's parser leaves whitespace before the colon in the field name.
            if (std.mem.trimEnd(u8, header.name, " \t").len != header.name.len) return .bad_request;
            const field = if (std.ascii.eqlIgnoreCase(header.name, "host"))
                &host
            else if (std.ascii.eqlIgnoreCase(header.name, "origin"))
                &origin
            else if (std.ascii.eqlIgnoreCase(header.name, token_header))
                &token
            else
                continue;
            if (field.* != null) return .bad_request;
            field.* = header.value;
        }

        const actual_host = host orelse return .bad_request;
        var origin_buf: ["http://127.0.0.1:65535".len]u8 = undefined;
        const expected_origin = std.fmt.bufPrint(&origin_buf, "http://127.0.0.1:{d}", .{self.port}) catch unreachable;
        if (!std.mem.eql(u8, actual_host, expected_origin["http://".len..])) return .forbidden;
        if (origin) |value| {
            if (!std.mem.eql(u8, value, expected_origin)) return .forbidden;
        }

        // The router skips empty slash-separated segments and ignores the query.
        const path = target[0 .. std.mem.indexOfScalar(u8, target, '?') orelse target.len];
        var segments = std.mem.tokenizeScalar(u8, path, '/');
        if (std.mem.eql(u8, segments.next() orelse "", "api")) {
            const value = token orelse return .unauthorized;
            if (value.len != self.token.len or
                !std.crypto.timing_safe.eql([64]u8, self.token, value[0..64].*)) return .unauthorized;
        }
        return null;
    }
};

fn isOriginForm(target: []const u8) bool {
    if (target.len == 0 or target[0] != '/') return false;
    var pos: usize = 0;
    while (pos < target.len) : (pos += 1) {
        const byte = target[pos];
        if (std.ascii.isAlphanumeric(byte)) continue;
        switch (byte) {
            '/', '?', '-', '.', '_', '~', '!', '$', '&', '\'', '(', ')', '*', '+', ',', ';', '=', ':', '@' => {},
            '%' => {
                if (target.len - pos < 3 or !std.ascii.isHex(target[pos + 1]) or !std.ascii.isHex(target[pos + 2])) return false;
                pos += 2;
            },
            else => return false,
        }
    }
    return true;
}
