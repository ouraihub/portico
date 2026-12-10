// expect-error: desktop asset: invalid resource path
const desktop = @import("portico_desktop");

pub fn main() void {
    const Assets = desktop.AssetTable(&.{.{
        .path = "/assets/../style.css",
        .mime = "text/css",
        .bytes = "",
    }});
    _ = Assets.get("/style.css");
}
