//! 用户页面的 POST 来源检查与表单解码。不改变 JSON API 的提取规则。
const std = @import("std");
const domain = @import("domain");
const portico = @import("portico");

/// 此示例直接监听 HTTP；只接受浏览器从当前 origin 发起的页面 POST。
pub const SameOrigin = struct {
    pub const extractor_kind = .same_origin;

    pub fn extract(input: anytype) portico.Error!SameOrigin {
        if (input.header("sec-fetch-site")) |site| {
            if (!std.mem.eql(u8, site, "same-origin")) return error.Forbidden;
        }
        const origin = input.header("origin") orelse return error.Forbidden;
        const host = input.header("host") orelse return error.Forbidden;
        const scheme = "http://";
        if (!std.mem.startsWith(u8, origin, scheme) or
            !std.ascii.eqlIgnoreCase(origin[scheme.len..], host)) return error.Forbidden;
        return .{};
    }
};

/// 读取浏览器原生编码；结果仅在当前请求内有效。
pub const Register = struct {
    pub const extractor_kind = .user_form;
    pub const consumes_body = true;
    value: domain.UserCreateDto,

    pub fn extract(input: anytype) portico.Error!Register {
        const ct = input.header("content-type") orelse return error.UnsupportedMediaType;
        const end = std.mem.indexOfScalar(u8, ct, ';') orelse ct.len;
        const media = std.mem.trim(u8, ct[0..end], " \t");
        if (!std.ascii.eqlIgnoreCase(media, "application/x-www-form-urlencoded")) {
            return error.UnsupportedMediaType;
        }
        if (input.header("content-length")) |length| {
            const n = std.fmt.parseInt(usize, length, 10) catch return error.BadRequest;
            if (n > input.body_limit) return error.PayloadTooLarge;
        }

        const allocator = input.allocator;
        var value: domain.UserCreateDto = .{ .name = "", .email = "", .password = "" };
        const fields = .{ "name", "email", "password" };
        var seen: [fields.len]bool = @splat(false);
        var pairs = std.mem.splitScalar(u8, try input.body(), '&');
        while (pairs.next()) |pair| {
            if (pair.len == 0) continue;
            const eq = std.mem.indexOfScalar(u8, pair, '=') orelse return error.BadRequest;
            const key = try decode(allocator, pair[0..eq]);
            inline for (fields, 0..) |field, i| {
                if (std.mem.eql(u8, key, field)) {
                    if (seen[i]) return error.BadRequest;
                    seen[i] = true;
                    @field(value, field) = try decode(allocator, pair[eq + 1 ..]);
                }
            }
        }
        return .{ .value = value };
    }
};

fn decode(allocator: std.mem.Allocator, raw: []const u8) portico.Error![]const u8 {
    const text = if (std.mem.indexOfAny(u8, raw, "%+") != null) blk: {
        var i: usize = 0;
        while (i < raw.len) : (i += 1) {
            if (raw[i] != '%') continue;
            if (raw.len - i < 3 or !std.ascii.isHex(raw[i + 1]) or !std.ascii.isHex(raw[i + 2])) {
                return error.BadRequest;
            }
            i += 2;
        }
        const bytes = try allocator.dupe(u8, raw);
        for (bytes) |*c| if (c.* == '+') {
            c.* = ' ';
        };
        break :blk std.Uri.percentDecodeInPlace(bytes);
    } else raw;
    if (!std.unicode.utf8ValidateSlice(text)) return error.BadRequest;
    return text;
}
