const std = @import("std");
const base = @import("base");
const extract = @import("extract");

pub const Error = @import("response").Error;
pub const Next = *const fn (ctx: *Context) Error!void;

pub const Context = struct {
    parts: *const extract.Parts = undefined,
    template: []const u8 = "",
    method: std.http.Method = .GET,
    params: []const extract.Param = &.{},
    user_data: ?*anyopaque = null,
    trace_storage: ?*TraceStorage = null,
    allocator: std.mem.Allocator,
    shutdown: ?*base.Shutdown = null,
    io: std.Io,
    /// 由 Chain 管理。每个 continuation 在同一链中只能进入一次。
    chain_step: usize = 0,
};

pub const TraceStorage = struct {
    bytes: [16]u8 = undefined,
    hex: [32]u8 = undefined,
    set: bool = false,
};
