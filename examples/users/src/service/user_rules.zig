//! Service 层校验规则。只向 ValidationErrors 写入固定字段名与固定文案。
const std = @import("std");
const core = @import("core");

pub const max_name_len = 64;
pub const max_email_len = 254;
pub const min_password_len = 8;

pub fn normalizeName(name: []const u8, errors: *core.ValidationErrors) []const u8 {
    const trimmed = std.mem.trim(u8, name, " \t");
    if (trimmed.len == 0 or trimmed.len > max_name_len) errors.add("name", "姓名不能为空且不能超过 64 个字符");
    return trimmed;
}

pub fn validateEmail(email: []const u8, errors: *core.ValidationErrors) void {
    if (email.len == 0 or email.len > max_email_len) {
        errors.add("email", "邮箱格式不正确");
        return;
    }
    const at = std.mem.indexOfScalar(u8, email, '@') orelse {
        errors.add("email", "邮箱格式不正确");
        return;
    };
    if (std.mem.indexOfScalarPos(u8, email, at + 1, '@') != null or at == 0) {
        errors.add("email", "邮箱格式不正确");
        return;
    }
    const host = email[at + 1 ..];
    const dot = std.mem.indexOfScalar(u8, host, '.') orelse {
        errors.add("email", "邮箱格式不正确");
        return;
    };
    if (dot == 0 or dot == host.len - 1) errors.add("email", "邮箱格式不正确");
}

pub fn validatePassword(password: []const u8, errors: *core.ValidationErrors) void {
    if (password.len < min_password_len) errors.add("password", "密码至少需要 8 个字符");
}

pub fn hashPassword(password: []const u8) [64]u8 {
    var digest: [32]u8 = undefined;
    std.crypto.hash.sha2.Sha256.hash(password, &digest, .{});
    return std.fmt.bytesToHex(digest, .lower);
}
