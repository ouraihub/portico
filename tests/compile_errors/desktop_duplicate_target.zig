// expect-error: desktop manifest: duplicate package target
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .targets = &.{ .windows_x86_64, .windows_x86_64 },
    }, &.{});
}
