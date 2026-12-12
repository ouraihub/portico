//! 依赖注入：编译期容器。
//!
//! 容器类型与布局在编译期由 Bean 列表确定，运行期只做构造与查询：
//! - 每个 Bean 一个字段，字段名为类型全名
//! - 构造顺序按依赖拓扑排序；成环或依赖未注册 → 编译错误
//! - 构造失败时按已构造顺序逆序回滚
//! - `get(B)` 返回容器内字段的地址，指针在容器生命周期内稳定
//!
//! 依赖方向：di → std。不依赖 server/router/app。

const std = @import("std");
const log_mod = @import("log");

pub const Allocator = std.mem.Allocator;
pub const Logger = log_mod.Logger;

/// 依赖注入容器。
///
/// `Beans` 是要托管的类型列表；`Config` 是可被注入的配置结构体
/// （Bean 的 `init` 形参类型若等于 `Config` 的某个字段类型，就注入该字段的值）。
pub fn Container(comptime Beans: []const type, comptime Config: type) type {
    return struct {
        const Self = @This();
        const Storage = storageType(Beans);

        storage: Storage = undefined,
        /// 已成功构造的 Bean 数，用于失败回滚与逆序销毁。
        built: usize = 0,

        /// 按依赖顺序构造全部 Bean。失败时回滚已构造部分并返回错误。
        pub fn init(self: *Self, allocator: Allocator, io: std.Io, logger: Logger, config: *const Config) !void {
            comptime {
                @setEvalBranchQuota(50_000);
                // 在这里触发全部编译期校验，确保错误在类型实例化时暴露
                _ = constructionOrder(Beans);
                validateBeanShapes(Beans, Config);
            }

            self.built = 0;
            errdefer self.deinit();

            const order = comptime constructionOrder(Beans);
            inline for (order) |bean_index| {
                const B = Beans[bean_index];
                @field(self.storage, @typeName(B)) = try constructInto(B, self, allocator, io, logger, config);
                self.built += 1;
            }
        }

        /// 按构造的逆序销毁。可重复调用。
        pub fn deinit(self: *Self) void {
            if (comptime Beans.len == 0) {
                self.* = undefined;
                return;
            }
            const order = comptime constructionOrder(Beans);

            var i = self.built;
            while (i > 0) {
                i -= 1;
                inline for (order, 0..) |bean_index, k| {
                    if (k == i) destroyBean(Beans[bean_index], self);
                }
            }

            self.built = 0;
            self.* = undefined;
        }

        /// 取得 Bean 的指针。指针指向容器字段，在容器生命周期内稳定。
        pub inline fn get(self: *Self, comptime B: type) *B {
            if (comptime beanIndex(Beans, B) == null) {
                @compileError("bean not registered: " ++ @typeName(B));
            }
            return &@field(self.storage, @typeName(B));
        }

        /// 已注册的 Bean 类型列表。
        pub fn beanTypes() []const type {
            return Beans;
        }
    };
}

// ---------------------------------------------------------------------------
// 编译期：布局与依赖分析
// ---------------------------------------------------------------------------

fn storageType(comptime Beans: []const type) type {
    var names: [Beans.len][]const u8 = undefined;
    var types: [Beans.len]type = undefined;
    for (Beans, 0..) |B, i| {
        names[i] = @typeName(B);
        types[i] = B;
    }
    return @Struct(.auto, null, &names, &types, &@splat(.{}));
}

fn beanIndex(comptime Beans: []const type, comptime T: type) ?usize {
    for (Beans, 0..) |B, i| {
        if (B == T) return i;
    }
    return null;
}

/// 配置结构体里类型为 `T` 的字段名。用于把配置值注入 Bean。
/// 全部在 comptime 求解：`@typeInfo` 需要编译期已知类型。
fn configFieldName(comptime Config: type, comptime T: type) ?[]const u8 {
    switch (@typeInfo(Config)) {
        .@"struct" => |st| {
            // 0.17.1 的 Struct 用三个并行数组，没有统一的 fields 列表
            for (st.field_types, st.field_names) |ft, name| {
                if (ft == T) return name;
            }
            return null;
        },
        else => return null,
    }
}

/// Bean 的 `init` 形参若是 `*T`，返回 T。
fn pointeeOf(comptime T: type) ?type {
    const info = @typeInfo(T);
    if (info != .pointer) return null;
    return info.pointer.child;
}

/// 编译期校验：每个 Bean 的 `init` 形参都必须可被满足
/// （std.mem.Allocator、std.Io、Logger、*Bean、配置字段）。
fn validateBeanShapes(comptime Beans: []const type, comptime Config: type) void {
    comptime {
        for (Beans) |B| {
            if (!@hasDecl(B, "init")) continue;
            const init_fn = B.init;
            const F = @typeInfo(@TypeOf(init_fn)).@"fn";

            if (F.return_type == null) {
                @compileError("bean init 必须是具体返回类型: " ++ @typeName(B));
            }

            for (F.param_types) |maybe_pt| {
                const PT = maybe_pt orelse @compileError(
                    "bean init 不支持泛型参数: " ++ @typeName(B),
                );
                if (PT == Allocator) continue;
                if (PT == std.Io) continue;
                if (PT == Logger) continue;
                if (configFieldName(Config, PT) != null) continue;
                if (pointeeOf(PT)) |Child| {
                    if (beanIndex(Beans, Child) == null) {
                        @compileError(
                            "unknown bean dependency: " ++ @typeName(B) ++
                                " requires *" ++ @typeName(Child) ++
                                ", which is not in the bean list",
                        );
                    }
                    continue;
                }
                @compileError(
                    "unsupported bean init parameter: " ++ @typeName(B) ++
                        " takes " ++ @typeName(PT) ++
                        "; supported: *Bean, std.mem.Allocator, or a config field type",
                );
            }
        }
    }
}

/// 依赖拓扑排序。成环时 `@compileError` 并列出环路。
fn constructionOrder(comptime Beans: []const type) []const usize {
    comptime {
        @setEvalBranchQuota(50_000);
        const n = Beans.len;
        if (n == 0) return &[_]usize{};

        // 邻接矩阵：adj[i][j] 表示 i 依赖 j
        var adj: [n][n]bool = undefined;
        for (0..n) |i| {
            for (0..n) |j| adj[i][j] = false;
        }

        for (Beans, 0..) |B, i| {
            if (!@hasDecl(B, "init")) continue;
            const F = @typeInfo(@TypeOf(B.init)).@"fn";
            for (F.param_types) |maybe_pt| {
                const PT = maybe_pt orelse continue;
                const Child = pointeeOf(PT) orelse continue;
                if (beanIndex(Beans, Child)) |j| adj[i][j] = true;
            }
        }

        // Kahn：出队顺序即构造顺序。
        // indeg[i] = i 依赖的、尚未构造的 Bean 个数。
        // 只有依赖全就绪（indeg == 0）的 Bean 才能先构造。
        var indeg: [n]usize = undefined;
        for (0..n) |i| {
            var d: usize = 0;
            for (0..n) |j| {
                if (adj[i][j]) d += 1;
            }
            indeg[i] = d;
        }

        var queue: [n]usize = undefined;
        var head: usize = 0;
        var tail: usize = 0;
        for (0..n) |i| {
            if (indeg[i] == 0) {
                queue[tail] = i;
                tail += 1;
            }
        }

        var out: [n]usize = undefined;
        var out_n: usize = 0;
        while (head < tail) {
            const u = queue[head];
            head += 1;
            out[out_n] = u;
            out_n += 1;

            // 所有依赖 u 的 Bean，其未就绪计数减一
            for (0..n) |v| {
                if (!adj[v][u]) continue;
                indeg[v] -= 1;
                if (indeg[v] == 0) {
                    queue[tail] = v;
                    tail += 1;
                }
            }
        }

        if (out_n != n) {
            // 找出仍在环中的 Bean，给出可读信息
            var msg: []const u8 = "circular bean dependency among:";
            for (0..n) |i| {
                if (indeg[i] == 0) continue;
                msg = msg ++ " " ++ @typeName(Beans[i]);
            }
            msg = msg ++ " (each still has unresolved dependencies)";
            @compileError(msg);
        }

        const result = out[0..out_n].*;
        return &result;
    }
}

// ---------------------------------------------------------------------------
// 运行期：构造与销毁
// ---------------------------------------------------------------------------

/// 构造单个 Bean：按 `init` 形参类型逐个填充实参。
///
/// 支持五种形参：
///   - `std.mem.Allocator`：注入调用方传入的分配器
///   - `std.Io`：注入运行时 I/O 句柄
///   - `Logger`：注入应用级日志器（已配好 sink 和级别）
///   - `*OtherBean`：注入容器内字段的地址
///   - 配置字段类型：注入该配置字段的值副本
fn constructInto(
    comptime B: type,
    self: anytype,
    allocator: Allocator,
    io: std.Io,
    logger: Logger,
    config: anytype,
) !B {
    if (!@hasDecl(B, "init")) return .{};

    const init_fn = B.init;
    const F = @typeInfo(@TypeOf(init_fn)).@"fn";
    var args: std.meta.ArgsTuple(@TypeOf(init_fn)) = undefined;

    inline for (F.param_types, 0..) |maybe_pt, k| {
        const PT = maybe_pt.?;

        if (comptime PT == Allocator) {
            args[k] = allocator;
        } else if (comptime PT == std.Io) {
            args[k] = io;
        } else if (comptime PT == Logger) {
            args[k] = logger;
        } else if (comptime configFieldName(@TypeOf(config.*), PT)) |field_name| {
            args[k] = @field(config.*, field_name);
        } else if (comptime pointeeOf(PT)) |Child| {
            args[k] = self.get(Child);
        } else {
            @compileError("unsupported bean init parameter: " ++ @typeName(PT) ++
                "; supported: *Bean, std.mem.Allocator, std.Io, Logger, or a config field type");
        }
    }

    return @call(.auto, init_fn, args);
}

fn destroyBean(comptime B: type, self: anytype) void {
    if (@hasDecl(B, "deinit")) {
        @field(self.storage, @typeName(B)).deinit();
    }
}

pub const EmptyConfig = struct {};
