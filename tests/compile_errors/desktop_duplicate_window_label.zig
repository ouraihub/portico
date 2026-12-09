// expect-error: desktop manifest: duplicate window label
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .windows = &.{ .{ .label = "main", .title = "Main" }, .{ .label = "Main", .title = "Other" } },
    }, &.{});
}
