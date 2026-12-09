// expect-error: desktop manifest: external WebView navigation must stay disabled
const desktop = @import("portico_desktop");

pub fn main() void {
    desktop.validateManifest(.{
        .id = "org.portico.fixture",
        .name = "Fixture",
        .display_name = "Fixture",
        .version = "1",
        .permissions = .{ .external_links = true },
        .security = .{ .allow_external_navigation = true },
    }, &.{});
}
