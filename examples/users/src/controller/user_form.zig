//! 用户页面的本地 HTTP 来源检查与表单字段默认值。
const std = @import("std");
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

/// 缺字段继续交给 UserService 校验，不改变页面的字段错误契约。
pub const Register = portico.Form(struct {
    name: []const u8 = "",
    email: []const u8 = "",
    password: []const u8 = "",
});
