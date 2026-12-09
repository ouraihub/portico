// expect-error: desktop manifest: invalid app name
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{ .id = "org.portico.fixture", .name = "Fixture\x00", .display_name = "Fixture", .version = "1" }, &.{});
}
