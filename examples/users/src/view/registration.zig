//! 原生注册表单。视图输入不含密码，只接收字段错误文案。
const portico = @import("portico");

pub const Form = struct {
    name: []const u8 = "",
    email: []const u8 = "",
    name_error: ?[]const u8 = null,
    email_error: ?[]const u8 = null,
    password_error: ?[]const u8 = null,
};

pub fn render(w: anytype, form: Form) !void {
    try w.append(
        \\<section class="card" aria-labelledby="register-heading">
        \\<div class="card-header">
        \\  <h2 id="register-heading" class="card-title">注册用户</h2>
        \\  <p class="card-copy">为演示环境添加一个用户账号。</p>
        \\</div>
        \\<form id="users-registration" class="flex flex-col gap-4 px-5 pb-5" action="/users" method="post">
    );
    if (form.name_error != null or form.email_error != null or form.password_error != null) {
        try w.append("<p class=\"rounded-control bg-danger-subtle px-3 py-2 text-sm text-danger\" role=\"alert\">提交失败，请修改下列字段。</p>");
    }
    try field(w, "name", "姓名", "text", "name", "例如：张三", form.name, form.name_error);
    try field(w, "email", "邮箱", "email", "email", "name@example.com", form.email, form.email_error);
    try field(w, "password", "密码", "password", "new-password", "至少 8 个字符", null, form.password_error);
    try w.append("<button class=\"button button-primary mt-1\" type=\"submit\">注册用户</button></form></section>");
}

fn field(
    w: anytype,
    comptime name: []const u8,
    comptime label: []const u8,
    comptime input_type: []const u8,
    comptime autocomplete: []const u8,
    comptime placeholder: []const u8,
    value: ?[]const u8,
    issue: ?[]const u8,
) !void {
    try w.append(if (issue != null) "<div class=\"grid gap-1.5\" data-invalid>" else "<div class=\"grid gap-1.5\">");
    try w.append("<label class=\"text-sm font-medium\" for=\"" ++ name ++ "\">" ++ label ++ "</label>");
    try w.append("<input class=\"control\" id=\"" ++ name ++ "\" name=\"" ++ name ++
        "\" type=\"" ++ input_type ++ "\" autocomplete=\"" ++ autocomplete ++
        "\" placeholder=\"" ++ placeholder ++ "\" required");
    if (value) |text| {
        try w.append(" value=\"");
        try portico.html.escape(w, text);
        try w.append("\"");
    }
    if (issue) |message| {
        try w.append(" aria-invalid=\"true\" aria-describedby=\"" ++ name ++ "-error\">");
        try w.append("<p class=\"text-sm text-danger\" id=\"" ++ name ++ "-error\">");
        try portico.html.escape(w, message);
        try w.append("</p>");
    } else try w.append(">");
    try w.append("</div>");
}
