//! 领域层：User 实体、校验规则、仓储端口契约。
//!
//! 模块 `user_domain`，无任何依赖（只用 std）。
//! 上层（service、infra、web）都依赖它，它不依赖任何上层。
const std = @import("std");

pub const UserId = u64;

/// 领域实体。`password_hash` 只在领域与存储之间流动，不进入任何响应 DTO。
pub const User = struct {
    id: UserId,
    name: []const u8,
    email: []const u8,
    password_hash: PasswordHash,
};

/// SHA-256 十六进制摘要。
pub const PasswordHash = [64]u8;

/// 待持久化的新用户。由 service 构造、交给仓储；仓储负责分配 id 并复制字符串。
pub const NewUserRecord = struct {
    name: []const u8,
    email: []const u8,
    password_hash: PasswordHash,
};

/// 仓储端口的错误契约。
pub const RepoError = error{ DuplicateEmail, OutOfMemory };

/// 仓储端口：编译期检查实现是否提供全部方法。
///
/// 要求的签名：
///   insert(self, NewUserRecord) RepoError!User
///   findById(self, UserId) ?User
///   findByEmail(self, []const u8) ?User      // 邮箱比较不区分大小写
///   list(self, offset: usize, out: []User) usize
///   remove(self, UserId) bool
pub fn assertRepository(comptime Repo: type) void {
    const required = [_][]const u8{ "insert", "findById", "findByEmail", "list", "remove" };
    for (required) |name| {
        if (!@hasDecl(Repo, name)) {
            @compileError("user repository " ++ @typeName(Repo) ++ " is missing `" ++ name ++ "`");
        }
    }
}

// --- 校验规则 ---------------------------------------------------------------

pub const ValidationError = error{ InvalidName, InvalidEmail, WeakPassword };

pub const max_name_len = 64;
pub const max_email_len = 254;
pub const min_password_len = 8;

/// 首尾空白不计入长度。返回去除空白后的名字。
pub fn normalizeName(name: []const u8) ValidationError![]const u8 {
    const trimmed = std.mem.trim(u8, name, " \t");
    if (trimmed.len == 0 or trimmed.len > max_name_len) return error.InvalidName;
    return trimmed;
}

/// 只做结构校验：恰好一个 `@`，本地部分非空，域名含 `.` 且不在首尾。
/// 是否可投递交给邮件确认流程，不在这里判断。
pub fn validateEmail(email: []const u8) ValidationError!void {
    if (email.len == 0 or email.len > max_email_len) return error.InvalidEmail;
    const at = std.mem.indexOfScalar(u8, email, '@') orelse return error.InvalidEmail;
    if (std.mem.indexOfScalarPos(u8, email, at + 1, '@') != null) return error.InvalidEmail;

    const local = email[0..at];
    const host = email[at + 1 ..];
    if (local.len == 0) return error.InvalidEmail;
    const dot = std.mem.indexOfScalar(u8, host, '.') orelse return error.InvalidEmail;
    if (dot == 0 or dot == host.len - 1) return error.InvalidEmail;
}

pub fn validatePassword(password: []const u8) ValidationError!void {
    if (password.len < min_password_len) return error.WeakPassword;
}

/// 示例用摘要。生产必须换成带盐慢哈希（`std.crypto.pwhash.argon2`）。
pub fn hashPassword(password: []const u8) PasswordHash {
    var digest: [32]u8 = undefined;
    std.crypto.hash.sha2.Sha256.hash(password, &digest, .{});
    return std.fmt.bytesToHex(digest, .lower);
}

// ---------------------------------------------------------------------------

const testing = std.testing;

test "email structure" {
    try validateEmail("ann@example.com");
    const bad = [_][]const u8{ "", "no-at.example.com", "@example.com", "a@@example.com", "a@b", "a@.com", "a@example." };
    for (bad) |e| try testing.expectError(error.InvalidEmail, validateEmail(e));
}

test "name is trimmed and bounded" {
    try testing.expectEqualStrings("ann", try normalizeName("  ann\t"));
    try testing.expectError(error.InvalidName, normalizeName("   "));
    const too_long: [max_name_len + 1]u8 = @splat('x');
    try testing.expectError(error.InvalidName, normalizeName(&too_long));
}

test "password length" {
    try validatePassword("12345678");
    try testing.expectError(error.WeakPassword, validatePassword("1234567"));
}

test "password hash is deterministic and hides plaintext" {
    const a = hashPassword("correct horse");
    try testing.expectEqualSlices(u8, &a, &hashPassword("correct horse"));
    try testing.expect(std.mem.indexOf(u8, &a, "correct") == null);
}
