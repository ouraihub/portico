// expect-error: desktop manifest: invalid app id
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{ .id = "CoN.fixture", .name = "Fixture", .display_name = "Fixture", .version = "1" }, &.{});
}
