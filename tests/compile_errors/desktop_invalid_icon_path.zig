// expect-error: desktop manifest: invalid icon path
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .icons = &.{.{ .path = "assets/../icon.png" }},
    }, &.{});
}
