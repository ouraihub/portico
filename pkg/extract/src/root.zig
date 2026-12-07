//! 提取器层：从请求中取出 handler 需要的值。
//!
//! 依赖方向：extract → response → std。
//!
//! 每个提取器是一个带 `extract` 的类型：
//!   `fn extract(parts: *const Parts) Error!Self`
//!
//! `Parts` 由 app 层在分派时填充，包含路径参数、query、
//! 请求体读取器与请求头访问；提取器不直接接触 socket。

const std = @import("std");
const core = @import("core");
const response = @import("response");
const base = @import("base");

pub const Error = response.Error;

/// 提取器可用的请求信息。由 app 层填充，生命周期为一个请求。
pub const Parts = struct {
    /// 路径参数（切片指向请求 target 缓冲）。
    params: []const Param = &.{},
    /// query string，含前导 `?` 或不含都可能；提取器统一处理。
    query_raw: []const u8 = "",
    /// 请求头访问。返回第一个匹配的值（头名不区分大小写）。
    header_fn: *const fn (ctx: *anyopaque, name: []const u8) ?[]const u8 = noHeader,
    header_ctx: ?*anyopaque = null,
    /// 读取整个请求体。成功返回的切片归 arena 所有。
    body_fn: *const fn (ctx: *anyopaque, allocator: std.mem.Allocator) Error![]const u8 = noBody,
    body_ctx: ?*anyopaque = null,
    /// 请求体上限，用于 `Content-Length` 预检。
    body_limit: usize = 2 * 1024 * 1024,
    /// 本请求的字段校验收集器。由 app 层放在请求帧上；为 null 时 `Validation` 提取失败。
    validation: ?*core.ValidationErrors = null,
    /// 该提取器分配的临时内存。
    allocator: std.mem.Allocator,

    pub fn header(self: *const Parts, name: []const u8) ?[]const u8 {
        return self.header_fn(self.header_ctx orelse @ptrCast(@constCast(self)), name);
    }

    /// 读取请求体。未提供读取器时按空体处理。
    pub fn body(self: *const Parts) Error![]const u8 {
        return self.body_fn(self.body_ctx orelse @ptrCast(@constCast(self)), self.allocator);
    }

    fn noHeader(_: *anyopaque, _: []const u8) ?[]const u8 {
        return null;
    }

    fn noBody(_: *anyopaque, _: std.mem.Allocator) Error![]const u8 {
        return "";
    }
};

/// 路径参数。定义在 base 层，与 router 层同一类型。
pub const Param = base.Param;

/// 路径参数 `{name}`。
///
/// `T` 支持：整数、`[]const u8`、以及字段名与参数名对应的 struct。
pub fn Path(comptime T: type) type {
    return struct {
        pub const extractor_kind = .path;
        value: T,

        pub fn extract(parts: *const Parts) Error!@This() {
            const info = @typeInfo(T);
            switch (info) {
                .int, .comptime_int => {
                    const raw = single(parts) orelse return error.BadRequest;
                    return .{ .value = std.fmt.parseInt(T, raw, 10) catch return error.BadRequest };
                },
                .pointer => |p| {
                    if (p.size != .slice or p.child != u8) {
                        @compileError("Path(...) supports only integers, []const u8, or structs");
                    }
                    const raw = single(parts) orelse return error.BadRequest;
                    return .{ .value = raw };
                },
                .@"struct" => |st| {
                    var out: T = undefined;
                    inline for (st.field_names, 0..) |name, i| {
                        const raw = find(parts.params, name) orelse return error.BadRequest;
                        const FT = st.field_types[i];
                        switch (@typeInfo(FT)) {
                            .int => @field(out, name) = std.fmt.parseInt(FT, raw, 10) catch
                                return error.BadRequest,
                            .pointer => @field(out, name) = raw,
                            else => @compileError(
                                "Path struct fields must be integers or []const u8, found " ++
                                    @typeName(FT),
                            ),
                        }
                    }
                    return .{ .value = out };
                },
                else => @compileError(
                    "Path(...) supports only integers, []const u8, or structs, found " ++ @typeName(T),
                ),
            }
        }

        /// 单参数提取：要求恰好一个路径参数。
        fn single(parts: *const Parts) ?[]const u8 {
            if (parts.params.len != 1) return null;
            return parts.params[0].value;
        }
    };
}

/// 查询参数 `?a=1&b=x`，解码到 struct `T`。
///
/// - 字段缺失时用字段默认值；无默认值则 400
/// - 支持整数、`[]const u8`、`bool`、`?T`
/// - 同名键取第一个
/// - 值做百分号解码（`%20` → 空格，`+` → 空格）
pub fn Query(comptime T: type) type {
    return struct {
        pub const extractor_kind = .query;
        value: T,

        pub fn extract(parts: *const Parts) Error!@This() {
            const raw = stripQuestion(parts.query_raw);
            const st = switch (@typeInfo(T)) {
                .@"struct" => |s_| s_,
                else => @compileError("Query(...) requires a struct, found " ++ @typeName(T)),
            };

            var out: T = undefined;
            inline for (st.field_names, 0..) |name, i| {
                const FT = st.field_types[i];
                const attrs = st.field_attrs[i];

                if (lookupQuery(raw, name)) |encoded| {
                    const decoded = try decodeInto(parts.allocator, encoded);
                    @field(out, name) = try parseScalar(FT, decoded);
                } else if (comptime attrs.defaultValue(FT)) |d| {
                    @field(out, name) = d;
                } else if (@typeInfo(FT) == .optional) {
                    @field(out, name) = null;
                } else {
                    return error.BadRequest;
                }
            }
            return .{ .value = out };
        }
    };
}

/// 请求体 JSON，解析到 `T`。
///
/// 校验顺序：Content-Type → Content-Length 预检 → 读取 → 解析。
/// - 非 `application/json` → 415
/// - 超过 `body_limit` → 413
/// - 解析失败或含未知字段 → 400
///
/// 解析结果分配在 `parts.allocator`（请求 arena），handler 返回后失效。
pub fn Json(comptime T: type) type {
    return struct {
        pub const extractor_kind = .json;
        /// 消耗请求体，必须是 handler 的最后一个形参。
        pub const consumes_body = true;
        value: T,

        pub fn extract(parts: *const Parts) Error!@This() {
            const ct = parts.header("content-type") orelse return error.UnsupportedMediaType;
            if (!isJsonContentType(ct)) return error.UnsupportedMediaType;

            if (parts.header("content-length")) |cl| {
                const n = std.fmt.parseInt(usize, std.mem.trim(u8, cl, " "), 10) catch
                    return error.BadRequest;
                if (n > parts.body_limit) return error.PayloadTooLarge;
            }

            const bytes = try parts.body();
            if (bytes.len > parts.body_limit) return error.PayloadTooLarge;

            const value = std.json.parseFromSliceLeaky(T, parts.allocator, bytes, .{}) catch |err|
                switch (err) {
                    error.OutOfMemory => return error.OutOfMemory,
                    else => return error.BadRequest,
                };
            return .{ .value = value };
        }
    };
}

/// 单个请求头。头名不区分大小写；缺失时为 null，不报错。
pub fn Header(comptime name: []const u8) type {
    return struct {
        pub const extractor_kind = .header;
        value: ?[]const u8,

        pub fn extract(parts: *const Parts) Error!@This() {
            return .{ .value = parts.header(name) };
        }
    };
}

/// 字段校验收集器（对应 BF.Core 的 `ValidationResult`）。
///
/// controller 取出 `errors` 交给 service；service 收集字段错误后返回自己的
/// 「校验失败」业务错误，框架把这些字段写进错误响应的 `errors` 数组。
/// 收集器属于本请求，不可保存到 Bean。
pub const Validation = struct {
    pub const extractor_kind = .validation;
    errors: *core.ValidationErrors,

    pub fn extract(parts: *const Parts) Error!@This() {
        return .{ .errors = parts.validation orelse return error.Internal };
    }
};

/// 请求级分配器。分配的内存在响应写出后统一释放，
/// 适合构造响应 DTO 之类的临时数据；不要把它存进 Bean。
pub const RequestArena = struct {
    pub const extractor_kind = .arena;
    allocator: std.mem.Allocator,

    pub fn extract(parts: *const Parts) Error!@This() {
        return .{ .allocator = parts.allocator };
    }
};

fn isJsonContentType(ct: []const u8) bool {
    // 允许 `application/json; charset=utf-8`
    const semi = std.mem.indexOfScalar(u8, ct, ';') orelse ct.len;
    const media = std.mem.trim(u8, ct[0..semi], " ");
    return std.ascii.eqlIgnoreCase(media, "application/json");
}

fn stripQuestion(raw: []const u8) []const u8 {
    if (raw.len > 0 and raw[0] == '?') return raw[1..];
    return raw;
}

/// 在 `a=1&b=2` 中找 `key` 的原始（未解码）值。
fn lookupQuery(raw: []const u8, key: []const u8) ?[]const u8 {
    var it = std.mem.splitScalar(u8, raw, '&');
    while (it.next()) |pair| {
        if (pair.len == 0) continue;
        const eq = std.mem.indexOfScalar(u8, pair, '=');
        const k = if (eq) |i| pair[0..i] else pair;
        if (!std.mem.eql(u8, k, key)) continue;
        return if (eq) |i| pair[i + 1 ..] else "";
    }
    return null;
}

/// 百分号解码，并把 `+` 视作空格。结果分配在 `allocator`。
fn decodeInto(allocator: std.mem.Allocator, encoded: []const u8) Error![]const u8 {
    if (std.mem.indexOfAny(u8, encoded, "%+") == null) return encoded;
    const buf = try allocator.alloc(u8, encoded.len);
    for (encoded, 0..) |c, i| buf[i] = if (c == '+') ' ' else c;
    return std.Uri.percentDecodeInPlace(buf);
}

fn parseScalar(comptime FT: type, raw: []const u8) Error!FT {
    switch (@typeInfo(FT)) {
        .int => return std.fmt.parseInt(FT, raw, 10) catch error.BadRequest,
        .bool => {
            if (std.mem.eql(u8, raw, "true") or std.mem.eql(u8, raw, "1")) return true;
            if (std.mem.eql(u8, raw, "false") or std.mem.eql(u8, raw, "0")) return false;
            return error.BadRequest;
        },
        .optional => |o| return try parseScalar(o.child, raw),
        .pointer => |p| {
            if (p.size != .slice or p.child != u8) {
                @compileError("Query field type not supported: " ++ @typeName(FT));
            }
            return raw;
        },
        .@"enum" => return std.meta.stringToEnum(FT, raw) orelse error.BadRequest,
        else => @compileError("Query field type not supported: " ++ @typeName(FT)),
    }
}

/// 按名字找路径参数。
pub fn find(params: []const Param, name: []const u8) ?[]const u8 {
    for (params) |p| {
        if (std.mem.eql(u8, p.name, name)) return p.value;
    }
    return null;
}

// ---------------------------------------------------------------------------

const testing = std.testing;

fn partsWith(params: []const Param) Parts {
    return .{ .params = params, .allocator = testing.allocator };
}

test "Path(u64) parses an integer" {
    const ps = [_]Param{.{ .name = "id", .value = "42" }};
    var parts = partsWith(&ps);
    const got = try Path(u64).extract(&parts);
    try testing.expectEqual(@as(u64, 42), got.value);
}

test "Path(u64) rejects non numeric" {
    const ps = [_]Param{.{ .name = "id", .value = "abc" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path(u64) rejects overflow" {
    const ps = [_]Param{.{ .name = "id", .value = "99999999999999999999999" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path([]const u8) passes through" {
    const ps = [_]Param{.{ .name = "slug", .value = "hello-world" }};
    var parts = partsWith(&ps);
    const got = try Path([]const u8).extract(&parts);
    try testing.expectEqualStrings("hello-world", got.value);
}

test "Path requires exactly one param" {
    const ps = [_]Param{};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(u64).extract(&parts));
}

test "Path(struct) binds by field name" {
    const Ids = struct { org: u32, user: u64 };
    const ps = [_]Param{
        .{ .name = "org", .value = "7" },
        .{ .name = "user", .value = "123" },
    };
    var parts = partsWith(&ps);
    const got = try Path(Ids).extract(&parts);
    try testing.expectEqual(@as(u32, 7), got.value.org);
    try testing.expectEqual(@as(u64, 123), got.value.user);
}

test "Path(struct) fails when a field is missing" {
    const Ids = struct { org: u32, user: u64 };
    const ps = [_]Param{.{ .name = "org", .value = "7" }};
    var parts = partsWith(&ps);
    try testing.expectError(error.BadRequest, Path(Ids).extract(&parts));
}

test "find returns null for unknown name" {
    const ps = [_]Param{.{ .name = "a", .value = "1" }};
    try testing.expect(find(&ps, "a") != null);
    try testing.expect(find(&ps, "b") == null);
}

test "Query decodes fields with defaults and optionals" {
    const Q = struct {
        page: u32 = 1,
        size: u32 = 20,
        q: ?[]const u8 = null,
        active: bool = false,
    };
    var parts: Parts = .{ .query_raw = "?size=50&q=hello%20world&active=true", .allocator = testing.allocator };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    parts.allocator = arena.allocator();

    const got = try Query(Q).extract(&parts);
    try testing.expectEqual(@as(u32, 1), got.value.page);
    try testing.expectEqual(@as(u32, 50), got.value.size);
    try testing.expectEqualStrings("hello world", got.value.q.?);
    try testing.expect(got.value.active);
}

test "Query plus sign decodes to space" {
    const Q = struct { q: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var parts: Parts = .{ .query_raw = "q=a+b", .allocator = arena.allocator() };
    const got = try Query(Q).extract(&parts);
    try testing.expectEqualStrings("a b", got.value.q);
}

test "Query missing required field is 400" {
    const Q = struct { id: u32 };
    var parts: Parts = .{ .query_raw = "", .allocator = testing.allocator };
    try testing.expectError(error.BadRequest, Query(Q).extract(&parts));
}

test "Query bad integer is 400" {
    const Q = struct { id: u32 };
    var parts: Parts = .{ .query_raw = "id=xx", .allocator = testing.allocator };
    try testing.expectError(error.BadRequest, Query(Q).extract(&parts));
}

test "Query first duplicate key wins" {
    const Q = struct { k: u32 };
    var parts: Parts = .{ .query_raw = "k=1&k=2", .allocator = testing.allocator };
    const got = try Query(Q).extract(&parts);
    try testing.expectEqual(@as(u32, 1), got.value.k);
}

const FakeReq = struct {
    headers: []const [2][]const u8,
    body: []const u8,

    fn header(ctx: *anyopaque, name: []const u8) ?[]const u8 {
        const self: *FakeReq = @ptrCast(@alignCast(ctx));
        for (self.headers) |h| {
            if (std.ascii.eqlIgnoreCase(h[0], name)) return h[1];
        }
        return null;
    }

    fn readBody(ctx: *anyopaque, allocator: std.mem.Allocator) Error![]const u8 {
        const self: *FakeReq = @ptrCast(@alignCast(ctx));
        return allocator.dupe(u8, self.body);
    }

    fn parts(self: *FakeReq, allocator: std.mem.Allocator, limit: usize) Parts {
        return .{
            .header_fn = header,
            .header_ctx = self,
            .body_fn = readBody,
            .body_ctx = self,
            .body_limit = limit,
            .allocator = allocator,
        };
    }
};

test "Json parses body" {
    const T = struct { name: []const u8, age: u32 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{
        .headers = &.{.{ "Content-Type", "application/json; charset=utf-8" }},
        .body = "{\"name\":\"ann\",\"age\":30}",
    };
    const parts = fr.parts(arena.allocator(), 1024);
    const got = try Json(T).extract(&parts);
    try testing.expectEqualStrings("ann", got.value.name);
    try testing.expectEqual(@as(u32, 30), got.value.age);
}

test "Json wrong content type is 415" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "content-type", "text/plain" }}, .body = "{}" };
    const parts = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.UnsupportedMediaType, Json(T).extract(&parts));
}

test "Json missing content type is 415" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{}, .body = "{}" };
    const parts = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.UnsupportedMediaType, Json(T).extract(&parts));
}

test "Json content-length over limit is 413 before reading" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{
        .headers = &.{ .{ "content-type", "application/json" }, .{ "content-length", "5000" } },
        .body = "{}",
    };
    const parts = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.PayloadTooLarge, Json(T).extract(&parts));
}

test "Json malformed body is 400" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "content-type", "application/json" }}, .body = "{not json" };
    const parts = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.BadRequest, Json(T).extract(&parts));
}

test "Json unknown field is 400" {
    const T = struct { name: []const u8 };
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{
        .headers = &.{.{ "content-type", "application/json" }},
        .body = "{\"name\":\"x\",\"extra\":1}",
    };
    const parts = fr.parts(arena.allocator(), 1024);
    try testing.expectError(error.BadRequest, Json(T).extract(&parts));
}

test "Header is case insensitive and optional" {
    var arena: std.heap.ArenaAllocator = .init(testing.allocator);
    defer arena.deinit();
    var fr: FakeReq = .{ .headers = &.{.{ "X-Request-Id", "abc" }}, .body = "" };
    const parts = fr.parts(arena.allocator(), 1024);
    const got = try Header("x-request-id").extract(&parts);
    try testing.expectEqualStrings("abc", got.value.?);
    const missing = try Header("x-missing").extract(&parts);
    try testing.expect(missing.value == null);
}

test "RequestArena exposes the parts allocator" {
    const parts: Parts = .{ .allocator = testing.allocator };
    const a = try RequestArena.extract(&parts);
    const buf = try a.allocator.alloc(u8, 4);
    defer testing.allocator.free(buf);
    try testing.expectEqual(@as(usize, 4), buf.len);
}

test "Validation hands out the request collector" {
    var collected: core.ValidationErrors = .{};
    const parts: Parts = .{ .validation = &collected, .allocator = testing.allocator };
    const v = try Validation.extract(&parts);
    v.errors.add("email", "invalid");
    try testing.expectEqual(@as(usize, 1), collected.slice().len);

    const bare: Parts = .{ .allocator = testing.allocator };
    try testing.expectError(error.Internal, Validation.extract(&bare));
}
