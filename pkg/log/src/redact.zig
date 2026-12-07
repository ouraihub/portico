const std = @import("std");

/// 脱敏模式。
pub const RedactMode = enum {
    off,
    safe,
    strict,
};

pub const redacted_value = "[REDACTED]";

pub fn isSensitiveKey(key: []const u8) bool {
    const suffixes = [_][]const u8{ "secret", "password", "token", "key" };
    for (suffixes) |suffix| {
        if (key.len < suffix.len) continue;
        const tail = key[key.len - suffix.len ..];
        var equal = true;
        for (tail, suffix) |a, b| {
            if (std.ascii.toLower(a) != b) {
                equal = false;
                break;
            }
        }
        if (equal) return true;
    }
    return false;
}

pub fn redactValue(mode: RedactMode, key: []const u8) ?[]const u8 {
    return switch (mode) {
        .off => null,
        .safe, .strict => if (isSensitiveKey(key)) redacted_value else null,
    };
}
