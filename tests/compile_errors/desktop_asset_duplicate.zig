// expect-error: desktop asset: duplicate resource path
const desktop = @import("portico_desktop");

pub fn main() void {
    const asset: desktop.Asset = .{ .path = "/style.css", .mime = "text/css", .bytes = "" };
    _ = desktop.AssetTable(&.{ asset, asset }).get(asset.path);
}
