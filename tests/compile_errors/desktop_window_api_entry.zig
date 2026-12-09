// expect-error: desktop manifest: invalid window frontend entry
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .windows = &.{.{ .label = "main", .title = "Main", .frontend_entry = "/api/health" }},
    }, &.{});
}
