// expect-error: desktop manifest: invalid version
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "12345678901234567890123456789012345678901234567890123456789012345",
    }, &.{});
}
