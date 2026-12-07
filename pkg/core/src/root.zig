//! 跨层基础契约：分页、错误码表、字段校验、错误响应体。
//!
//! 依赖方向：core → std。不依赖 HTTP 框架、数据库或任何业务模块，
//! 因此 controller、service、dao 三层都可以引用它。
//! 对应 BF.Core 的 Models/Params、Models/Results、IResponseEnum、IValidator。
const std = @import("std");

// --- 分页 -------------------------------------------------------------------

/// 分页查询。controller 从 query string 绑定，原样传给 service 与 dao。
///
/// 页码从 1 开始。上限是常量而不是字段：字段会被 query string 绑定，
/// 放成字段等于让调用方自己决定上限。
pub const PageQuery = struct {
    page: u32 = 1,
    page_size: u32 = default_page_size,

    pub const default_page_size: u32 = 20;
    pub const max_page_size: u32 = 100;

    /// 夹紧非法值：页码 0 视为 1，页大小 0 取默认值，超过上限取上限。
    pub fn normalized(self: PageQuery) PageQuery {
        return .{
            .page = @max(self.page, 1),
            .page_size = if (self.page_size == 0) default_page_size else @min(self.page_size, max_page_size),
        };
    }

    /// 本页第一条记录的下标。先归一化，调用方不必关心非法值。
    pub fn offset(self: PageQuery) usize {
        const q = self.normalized();
        return (@as(usize, q.page) - 1) * q.page_size;
    }
};

/// 分页结果。dao 返回 `PageResult(Entity)`，controller 用 `map` 转成 `PageResult(Vo)`。
pub fn PageResult(comptime T: type) type {
    return struct {
        const Self = @This();

        records: []const T,
        total: usize,
        page: u32,
        page_size: u32,

        pub fn totalPages(self: Self) usize {
            if (self.page_size == 0) return 0;
            return (self.total + self.page_size - 1) / self.page_size;
        }

        pub fn hasNext(self: Self) bool {
            return self.page < self.totalPages();
        }

        pub fn hasPrevious(self: Self) bool {
            return self.page > 1;
        }

        /// 逐条转换记录，分页元数据原样保留。`f` 形如 `fn (T) U`；结果分配在 `allocator`。
        pub fn map(
            self: Self,
            comptime U: type,
            allocator: std.mem.Allocator,
            comptime f: fn (T) U,
        ) std.mem.Allocator.Error!PageResult(U) {
            const out = try allocator.alloc(U, self.records.len);
            for (self.records, out) |r, *o| o.* = f(r);
            return .{ .records = out, .total = self.total, .page = self.page, .page_size = self.page_size };
        }
    };
}

// --- 错误码表 ---------------------------------------------------------------

/// 一个错误的对外描述。对应 BF.Core 的 `IResponseEnum`，多了 HTTP 状态。
///
/// - `code`：业务错误码，前端按它分支。0 保留给成功，不可使用。
/// - `status`：HTTP 状态码，表达协议语义，与 `code` 互不替代。
/// - `message`：给调用方看的固定文案。编译期常量，不拼接任何输入（工程规范 §7）。
pub const ErrorEntry = struct {
    code: u32,
    status: std.http.Status,
    message: []const u8,
};

/// 把一个模块的错误集与错误码表绑定，并在编译期校验：
///
/// - 错误集里的每个错误都在表里（漏登记 → 编译失败）
/// - 表里没有错误集之外的键（拼写错误 → 编译失败）
/// - code 非 0，状态码是 4xx/5xx
///
/// ```zig
/// pub const UserError = error{ UserNotFound, DuplicateEmail };
/// pub const catalog = core.ErrorCatalog(UserError, .{
///     .UserNotFound   = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
///     .DuplicateEmail = .{ .code = 2002, .status = .conflict,  .message = "邮箱已注册" },
/// });
/// ```
///
/// 跨表的 code 唯一性由 `assertUniqueCodes` 在应用组装时检查。
pub fn ErrorCatalog(comptime E: type, comptime table: anytype) type {
    return ErrorCatalogOpts(E, table, .{});
}

pub const CatalogOptions = struct {
    /// 这张表就是框架内置表：不再跳过同名成员，也不允许出现「表里没有的错误」。
    is_framework: bool = false,
};

pub fn ErrorCatalogOpts(comptime E: type, comptime table: anytype, comptime opts: CatalogOptions) type {
    const names = errorNames(E);
    const Table = @TypeOf(table);

    comptime {
        for (names) |name| {
            // 与框架内置同名的错误（如 OutOfMemory）由框架映射，不要求登记
            if (!opts.is_framework and isFrameworkErrorName(name)) continue;
            if (!@hasField(Table, name)) {
                @compileError("error catalog for " ++ @typeName(E) ++ " is missing entry for `" ++ name ++ "`");
            }
            const entry = toEntry(@field(table, name));
            if (entry.code == 0) {
                @compileError("error catalog entry `" ++ name ++ "`: code 0 is reserved for success");
            }
            if (@backingInt(entry.status) < 400) {
                @compileError("error catalog entry `" ++ name ++ "`: status must be 4xx or 5xx");
            }
        }
        for (@typeInfo(Table).@"struct".field_names) |key| {
            if (!opts.is_framework and isFrameworkErrorName(key)) {
                @compileError("business error `" ++ key ++ "` shadows a framework built-in error; use a module-specific name");
            }
            var known = false;
            for (names) |name| {
                if (std.mem.eql(u8, key, name)) known = true;
            }
            if (!known) {
                @compileError("error catalog for " ++ @typeName(E) ++ " has entry `" ++ key ++ "` that is not in the error set");
            }
        }
    }

    return struct {
        pub const Error = E;

        /// 本表登记的条目（不含框架内置错误），按声明顺序。
        /// 供唯一性检查与文档导出。
        pub const entries: []const Entry = blk: {
            var out: []const Entry = &.{};
            for (names) |name| {
                if (!opts.is_framework and isFrameworkErrorName(name)) continue;
                out = out ++ [_]Entry{.{ .name = name, .entry = toEntry(@field(table, name)) }};
            }
            break :blk out;
        };

        pub const Entry = struct {
            name: []const u8,
            entry: ErrorEntry,
        };

        /// 运行期按错误值查表。不属于本表的错误返回 null。
        pub fn lookup(err: anyerror) ?ErrorEntry {
            inline for (names) |name| {
                if (!opts.is_framework and comptime isFrameworkErrorName(name)) continue;
                if (err == @field(anyerror, name)) return comptime toEntry(@field(table, name));
            }
            return null;
        }

        /// 编译期判断：某个错误名是否由本表或框架内置处理。
        pub fn contains(comptime name: []const u8) bool {
            if (!opts.is_framework and isFrameworkErrorName(name)) return true;
            for (names) |n| {
                if (std.mem.eql(u8, n, name)) return true;
            }
            return false;
        }
    };
}

/// 检查业务错误码表与框架内置表之间不冲突。
///
/// - 业务表之间、业务表与内置表之间 code 不能重复（内置表内部允许同码，
///   例如 OutOfMemory 与 Internal 都是 5000）
/// - 业务错误不能与内置错误同名：Zig 的错误名是全局的，同名会被内置映射吃掉，
///   业务条目永远不会生效。应改用带业务前缀的名字（`UserNotFound` 而非 `NotFound`）
pub fn assertUniqueCodes(comptime Builtin: type, comptime catalogs: []const type) void {
    comptime {
        const Seen = struct { code: u32, name: []const u8 };
        var seen: []const Seen = &.{};
        for (catalogs) |C| {
            for (C.entries) |e| {
                for (Builtin.entries) |b| {
                    if (std.mem.eql(u8, b.name, e.name)) {
                        @compileError("business error `" ++ e.name ++ "` shadows a framework built-in error; use a module-specific name");
                    }
                    if (b.entry.code == e.entry.code) {
                        @compileError(std.fmt.comptimePrint(
                            "error code {d} of `{s}` collides with framework built-in `{s}`",
                            .{ e.entry.code, e.name, b.name },
                        ));
                    }
                }
                for (seen) |s| {
                    if (s.code == e.entry.code) {
                        @compileError(std.fmt.comptimePrint(
                            "error code {d} is used by both `{s}` and `{s}`",
                            .{ e.entry.code, s.name, e.name },
                        ));
                    }
                }
                seen = seen ++ [_]Seen{.{ .code = e.entry.code, .name = e.name }};
            }
        }
    }
}

/// 表项是匿名结构体字面量；0.17.1 不会把嵌套字面量自动转成 `ErrorEntry`，逐字段取。
fn toEntry(comptime raw: anytype) ErrorEntry {
    return .{ .code = raw.code, .status = raw.status, .message = raw.message };
}

/// 属于框架内置错误集的成员名（core 不认识 response，因此在这里按语义固定）。
/// 与 `pkg/response` 的 `Error` 成员保持一致。
pub const framework_error_names = [_][]const u8{
    "BadRequest",          "Unauthorized",    "Forbidden",       "NotFound",
    "MethodNotAllowed",    "Conflict",        "PayloadTooLarge", "UnsupportedMediaType",
    "UnprocessableEntity", "TooManyRequests", "Internal",        "NotImplemented",
    "ServiceUnavailable",  "OutOfMemory",
};

fn isFrameworkErrorName(comptime name: []const u8) bool {
    for (framework_error_names) |n| {
        if (std.mem.eql(u8, n, name)) return true;
    }
    return false;
}

fn errorNames(comptime E: type) []const [:0]const u8 {
    return switch (@typeInfo(E)) {
        .error_set => |es| es.error_names orelse
            @compileError("error catalog requires a concrete error set, not anyerror"),
        else => @compileError("error catalog requires an error set, found " ++ @typeName(E)),
    };
}

// --- 字段校验 ---------------------------------------------------------------

/// 一条字段级校验错误。对应 BF.Core 的 `ValidationError(PropertyName, ErrorMessage)`。
pub const FieldError = struct {
    field: []const u8,
    message: []const u8,
};

/// 字段校验错误收集器。定长、不分配，由框架在每个请求上提供。
///
/// service 逐条检查、全部收集后再返回一个错误（如 `error.ValidationFailed`），
/// 前端因此能一次标红所有问题字段，而不是改一个报一个。
///
/// `field` 与 `message` 是编译期常量：错误体不回显用户输入。
/// 超出容量的条目计入 `dropped`，不报错。
pub const ValidationErrors = struct {
    pub const capacity = 16;

    items: [capacity]FieldError = undefined,
    len: usize = 0,
    dropped: usize = 0,

    pub fn add(self: *ValidationErrors, comptime field: []const u8, comptime message: []const u8) void {
        if (self.len == capacity) {
            self.dropped += 1;
            return;
        }
        self.items[self.len] = .{ .field = field, .message = message };
        self.len += 1;
    }

    pub fn isEmpty(self: *const ValidationErrors) bool {
        return self.len == 0;
    }

    pub fn slice(self: *const ValidationErrors) []const FieldError {
        return self.items[0..self.len];
    }
};

// --- 错误响应体 -------------------------------------------------------------

/// 错误响应体：`{"code":2002,"message":"…","trace_id":"…","errors":[…]}`。
/// `errors` 只在有字段错误时出现。
pub const ErrorResponse = struct {
    code: u32,
    message: []const u8,
    trace_id: []const u8,
    errors: ?[]const FieldError = null,
};

// ---------------------------------------------------------------------------

const testing = std.testing;

test "PageQuery clamps invalid values and caps page size" {
    const q = (PageQuery{ .page = 0, .page_size = 1000 }).normalized();
    try testing.expectEqual(@as(u32, 1), q.page);
    try testing.expectEqual(PageQuery.max_page_size, q.page_size);
    try testing.expectEqual(PageQuery.default_page_size, (PageQuery{ .page_size = 0 }).normalized().page_size);
    try testing.expectEqual(@as(usize, 40), (PageQuery{ .page = 3, .page_size = 20 }).offset());
}

test "PageResult metadata and map" {
    const r = PageResult(u32){ .records = &.{ 1, 2 }, .total = 25, .page = 2, .page_size = 10 };
    try testing.expectEqual(@as(usize, 3), r.totalPages());
    try testing.expect(r.hasNext());
    try testing.expect(r.hasPrevious());

    const doubled = try r.map(u64, testing.allocator, struct {
        fn f(x: u32) u64 {
            return @as(u64, x) * 2;
        }
    }.f);
    defer testing.allocator.free(doubled.records);
    try testing.expectEqualSlices(u64, &.{ 2, 4 }, doubled.records);
    try testing.expectEqual(@as(usize, 25), doubled.total);
}

const SampleError = error{ UserNotFound, DuplicateEmail };
const sample_catalog = ErrorCatalog(SampleError, .{
    .UserNotFound = .{ .code = 2001, .status = .not_found, .message = "用户不存在" },
    .DuplicateEmail = .{ .code = 2002, .status = .conflict, .message = "邮箱已注册" },
});

test "ErrorCatalog looks up entries and ignores foreign errors" {
    try testing.expectEqual(@as(u32, 2002), sample_catalog.lookup(error.DuplicateEmail).?.code);
    try testing.expectEqual(std.http.Status.not_found, sample_catalog.lookup(error.UserNotFound).?.status);
    try testing.expect(sample_catalog.lookup(error.OutOfMemory) == null);
    try testing.expect(comptime sample_catalog.contains("UserNotFound"));
    try testing.expect(!comptime sample_catalog.contains("Other"));
    try testing.expectEqual(@as(usize, 2), sample_catalog.entries.len);
}

test "assertUniqueCodes accepts disjoint catalogs" {
    const Builtin = ErrorCatalogOpts(error{NotFound}, .{
        .NotFound = .{ .code = 4404, .status = .not_found, .message = "not found" },
    }, .{ .is_framework = true });
    comptime assertUniqueCodes(Builtin, &.{sample_catalog});
}

test "ValidationErrors collects in order and counts overflow" {
    var v: ValidationErrors = .{};
    try testing.expect(v.isEmpty());
    v.add("email", "邮箱格式不正确");
    v.add("password", "密码至少 8 位");
    try testing.expectEqual(@as(usize, 2), v.slice().len);
    try testing.expectEqualStrings("password", v.slice()[1].field);

    for (0..ValidationErrors.capacity) |_| v.add("x", "y");
    try testing.expectEqual(ValidationErrors.capacity, v.len);
    try testing.expectEqual(@as(usize, 2), v.dropped);
}

test "ErrorResponse omits errors when absent" {
    var buf: [256]u8 = undefined;
    var w: std.Io.Writer = .fixed(&buf);
    try w.print("{f}", .{std.json.fmt(ErrorResponse{ .code = 4404, .message = "not found", .trace_id = "" }, .{
        .emit_null_optional_fields = false,
    })});
    try testing.expectEqualStrings("{\"code\":4404,\"message\":\"not found\",\"trace_id\":\"\"}", w.buffered());
}
