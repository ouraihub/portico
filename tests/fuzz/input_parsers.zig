//! 解析器 fuzz 回归入口。
//!
//! 常规 `zig build test-fuzz` 执行固定 corpus；外部 fuzz runner 可调用 `fuzzOne`。
//! 目标是：任意输入只返回错误，不 panic、不越界。
const std = @import("std");
const extract = @import("extract");
const config = @import("config");

pub fn fuzzOne(input: []const u8) void {
    var arena: std.heap.ArenaAllocator = .init(std.heap.page_allocator);
    defer arena.deinit();

    // Query 通过一个带默认字段的结构体进入真实 extractor。
    const Parts = extract.Parts;
    const parts: Parts = .{
        .query_raw = input,
        .allocator = arena.allocator(),
    };
    _ = extract.Query(struct {
        page: u32 = 1,
        size: u32 = 20,
    }).extract(&parts) catch {};

    _ = config.parseValue(u64, input) catch {};
}

test "fuzz parser corpus" {
    const corpus = [_][]const u8{
        "",
        "page=1&size=20",
        "page=%zz",
        "page=999999999999999999999",
        "size=-1",
        "%00=%ff",
        "{",
        "\\xff\\xfe\\xfd",
    };
    for (corpus) |input| fuzzOne(input);
}
