const std = @import("std");
const backend = @import("host.zig");
const Error = @import("error.zig").Error;

pub const Paths = if (backend.windows)
    @import("host/windows/paths.zig").Paths
else if (backend.linux)
    @import("host/linux/paths.zig").Paths
else
    struct {
        pub const appData = unsupported;
        pub const cache = unsupported;
        pub const logs = unsupported;
        pub const webviewData = unsupported;

        fn unsupported(_: std.mem.Allocator, _: std.Io, _: []const u8) Error![]u8 {
            return error.UnsupportedPlatform;
        }
    };
