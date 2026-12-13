//! Verify startup detection with recorded lines, without launching a plugin.
const std = @import("std");
const StartupOutput = @import("tunnel").StartupOutput;

test "only a connected Quick Tunnel with an exact public hostname is published" {
    var output: StartupOutput = .{};
    for ("stamp INF | https://wrong.trycloudflare.com.evil.test |\r\n") |c| output.feed(c);
    try std.testing.expectEqual(@as(usize, 0), output.host_len);
    for ("stamp INF | https://a-test.trycloudflare.com |\r\n") |c| output.feed(c);
    try std.testing.expect(!output.ready());
    for ("stamp INF Registered tunnel connection connIndex=0\r\n") |c| output.feed(c);
    try std.testing.expect(output.ready());
    try std.testing.expectEqualStrings("a-test.trycloudflare.com", output.host[0..output.host_len]);
}

test "Cloudflare provisioning throttling is reported without retaining the response" {
    var output: StartupOutput = .{};
    for ("quick tunnel provisioning failed with status 429: [10000] Tunnelstore request failed\r\n") |c| output.feed(c);
    try std.testing.expectEqual(error.CloudflareRateLimited, output.failure.?);
    try std.testing.expect(!output.ready());
}
