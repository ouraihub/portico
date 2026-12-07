const std = @import("std");
const testing = std.testing;
const log = @import("log");
const isSensitiveKey = log.isSensitiveKey;
const redactValue = log.redactValue;

test "sensitive key detection" {
    try testing.expect(isSensitiveKey("db_password"));
    try testing.expect(isSensitiveKey("api_token"));
    try testing.expect(isSensitiveKey("signing_key"));
    try testing.expect(isSensitiveKey("client_secret"));
    try testing.expect(isSensitiveKey("DB_PASSWORD"));
    try testing.expect(!isSensitiveKey("port"));
    try testing.expect(!isSensitiveKey("host"));
    try testing.expect(!isSensitiveKey("pool_size"));
    try testing.expect(!isSensitiveKey("key_count"));
}

test "redact modes" {
    try testing.expect(redactValue(.off, "db_password") == null);
    try testing.expectEqualStrings("[REDACTED]", redactValue(.safe, "db_password").?);
    try testing.expect(redactValue(.safe, "port") == null);
}
