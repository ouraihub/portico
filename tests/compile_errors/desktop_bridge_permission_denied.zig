// expect-error: desktop manifest: bridge permission not granted: clipboard_read
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .permissions = .{ .clipboard = true },
    }, &.{.clipboard_read});
}
