// expect-error: Form field 'age' must be []const u8 or ?[]const u8
const extract = @import("extract");

pub fn main() void {
    _ = extract.Form(struct { age: u32 });
}
