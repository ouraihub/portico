//! 原生注册表单。视图输入不含密码，只接收字段错误文案。
const html = @import("html.zig");

pub const Form = struct {
    name: []const u8 = "",
    email: []const u8 = "",
    name_error: ?[]const u8 = null,
    email_error: ?[]const u8 = null,
    password_error: ?[]const u8 = null,
};

pub fn render(w: anytype, form: Form) !void {
    try w.append(
        \\<section aria-labelledby="register-heading">
        \\<h2 id="register-heading">注册用户</h2>
        \\<form action="/users" method="post">
    );
    if (form.name_error != null or form.email_error != null or form.password_error != null) {
        try w.append("<p class=\"error\" role=\"alert\">提交失败，请修改下列字段。</p>");
    }
    try field(w, "name", "姓名", "text", "name", form.name, form.name_error);
    try field(w, "email", "邮箱", "email", "email", form.email, form.email_error);
    try field(w, "password", "密码", "password", "new-password", null, form.password_error);
    try w.append("<p><button type=\"submit\">注册</button></p></form></section>");
}

fn field(
    w: anytype,
    comptime name: []const u8,
    comptime label: []const u8,
    comptime input_type: []const u8,
    comptime autocomplete: []const u8,
    value: ?[]const u8,
    issue: ?[]const u8,
) !void {
    try w.append("<div><label for=\"" ++ name ++ "\">" ++ label ++ "</label>");
    try w.append("<input id=\"" ++ name ++ "\" name=\"" ++ name ++
        "\" type=\"" ++ input_type ++ "\" autocomplete=\"" ++ autocomplete ++ "\" required");
    if (value) |text| {
        try w.append(" value=\"");
        try html.escape(w, text);
        try w.append("\"");
    }
    if (issue) |message| {
        try w.append(" aria-invalid=\"true\" aria-describedby=\"" ++ name ++ "-error\">");
        try w.append("<p class=\"error\" id=\"" ++ name ++ "-error\">");
        try html.escape(w, message);
        try w.append("</p>");
    } else try w.append(">");
    try w.append("</div>");
}
