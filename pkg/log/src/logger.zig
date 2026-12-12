const std = @import("std");
const types = @import("types.zig");
const sink_mod = @import("sink.zig");

pub const Logger = struct {
    io: std.Io,
    min_level: types.Level = .info,
    sink: ?sink_mod.Sink = null,
    trace: types.TraceId = .{},
    level_control: ?*const types.LevelControl = null,

    pub fn init(io: std.Io, min_level: types.Level) Logger {
        return .{ .io = io, .min_level = min_level };
    }

    pub fn withSink(self: Logger, sink: sink_mod.Sink) Logger {
        var copy = self;
        copy.sink = sink;
        return copy;
    }

    pub fn withTrace(self: Logger, trace: types.TraceId) Logger {
        var copy = self;
        copy.trace = trace;
        return copy;
    }

    /// The shared control outlives this logger and its copies.
    pub fn withLevelControl(self: Logger, control: *const types.LevelControl) Logger {
        var copy = self;
        copy.level_control = control;
        return copy;
    }

    pub fn debug(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.debug, event, fields);
    }
    pub fn info(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.info, event, fields);
    }
    pub fn warn(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.warn, event, fields);
    }
    pub fn err(self: Logger, comptime event: []const u8, fields: anytype) void {
        self.emit(.err, event, fields);
    }

    fn emit(self: Logger, comptime level: types.Level, comptime event: []const u8, fields: anytype) void {
        comptime {
            types.validateEventName(event);
            switch (@typeInfo(@TypeOf(fields))) {
                .@"struct" => |st| for (st.field_types) |FT| if (!types.isLoggable(FT)) @compileError(
                    "log field type not loggable: " ++ @typeName(FT) ++ " — use log.Safe(\"...\") for constants, or record a number/count instead",
                ),
                else => @compileError("log fields must be an anonymous struct"),
            }
        }
        const output = self.sink orelse return;
        const minimum = if (self.level_control) |control| control.get() else self.min_level;
        if (@backingInt(level) < @backingInt(minimum)) return;
        var buf: [1024]u8 = undefined;
        var w: std.Io.Writer = .fixed(&buf);
        w.print("{{\"level\":\"{s}\",\"event\":\"{s}\",\"unix_ms\":{d}", .{ level.label(), event, std.Io.Clock.real.now(self.io).toMilliseconds() }) catch return;
        if (self.trace.set) w.print(",\"trace\":\"{x}\"", .{self.trace.bytes}) catch return;
        switch (@typeInfo(@TypeOf(fields))) {
            .@"struct" => |st| inline for (st.field_names, 0..) |name, i| {
                const FT = st.field_types[i];
                const value: FT = @field(fields, name);
                w.print(",\"{s}\":", .{name}) catch return;
                writeValue(&w, value) catch return;
            },
            else => unreachable,
        }
        w.writeAll("}") catch return;
        output.write(w.buffered());
    }
};

fn writeValue(w: *std.Io.Writer, value: anytype) !void {
    switch (@typeInfo(@TypeOf(value))) {
        .int, .comptime_int => try w.print("{d}", .{value}),
        .float => try w.print("{d}", .{value}),
        .bool => try w.writeAll(if (value) "true" else "false"),
        .@"enum" => try w.print("\"{s}\"", .{@tagName(value)}),
        .optional => |o| if (value) |v| try writeValue(w, @as(o.child, v)) else try w.writeAll("null"),
        .@"struct" => {
            const T = @TypeOf(value);
            if (T == types.Safe) try std.json.Stringify.value(value.text, .{}, w) else if (T == types.TraceId) {
                if (value.set) try w.print("\"{x}\"", .{value.bytes}) else try w.writeAll("null");
            } else try w.writeAll("null");
        },
        else => try w.writeAll("null"),
    }
}
