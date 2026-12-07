const std = @import("std");
const pattern = @import("pattern.zig");

pub const Method = std.http.Method;

pub fn route(comptime method: Method, comptime tmpl: []const u8, comptime handler: anytype) type {
    comptime {
        if (pattern.validatePattern(tmpl)) |err_name| @compileError("invalid route pattern \"" ++ tmpl ++ "\": " ++ err_name);
        if (@TypeOf(handler) != type and @typeInfo(@TypeOf(handler)) != .@"fn") @compileError("route handler must be a function, got " ++ @typeName(@TypeOf(handler)));
    }
    return struct {
        pub const http_method: Method = method;
        pub const path_pattern = tmpl;
        pub const endpoint = handler;
        pub const param_count = pattern.paramCount(tmpl);
        pub const canonical = pattern.normalized(tmpl);
    };
}

pub fn get(comptime p: []const u8, comptime h: anytype) type {
    return route(.GET, p, h);
}
pub fn post(comptime p: []const u8, comptime h: anytype) type {
    return route(.POST, p, h);
}
pub fn put(comptime p: []const u8, comptime h: anytype) type {
    return route(.PUT, p, h);
}
pub fn patch(comptime p: []const u8, comptime h: anytype) type {
    return route(.PATCH, p, h);
}
pub fn delete(comptime p: []const u8, comptime h: anytype) type {
    return route(.DELETE, p, h);
}

pub const ParamKind = enum { bean, call_info, extractor, unsupported };

pub fn extractorConsumesBody(comptime T: type) bool {
    return @hasDecl(T, "consumes_body") and T.consumes_body;
}

pub fn classifyParam(comptime Beans: []const type, comptime T: type) ParamKind {
    const info = @typeInfo(T);
    if (info == .@"struct" and @hasDecl(T, "extractor_kind")) return .extractor;
    if (info != .pointer) return .unsupported;
    const Child = info.pointer.child;
    for (Beans) |B| if (B == Child) return .bean;
    if (@hasField(Child, "req") and @hasField(Child, "params")) return .call_info;
    return .unsupported;
}
