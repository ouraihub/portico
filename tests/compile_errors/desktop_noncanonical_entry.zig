// expect-error: desktop manifest: invalid frontend entry
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .frontend = .{ .entry = "/ui/%2e%2e/api" },
    }, &.{});
}
