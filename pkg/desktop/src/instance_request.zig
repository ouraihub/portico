const std = @import("std");
const manifest = @import("manifest.zig");

pub const Request = union(enum) {
    activate,
    open_deep_link: []const u8,
    new_window: []const u8,
};

pub const max_frame = 2048;
const header_len = 4;
const max_payload = max_frame - header_len;
const magic: u8 = 0x50;

pub fn encode(buffer: *[max_frame]u8, request: Request) ?[]const u8 {
    const kind: u8 = switch (request) {
        .activate => 0,
        .open_deep_link => 1,
        .new_window => 2,
    };
    const payload = switch (request) {
        .activate => "",
        .open_deep_link => |value| if (manifest.validEntry(value)) value else return null,
        .new_window => |value| if (manifest.validIdentifier(value, 64)) value else return null,
    };
    if (payload.len > max_payload) return null;
    buffer[0] = magic;
    buffer[1] = kind;
    std.mem.writeInt(u16, buffer[2..4], @intCast(payload.len), .little);
    @memcpy(buffer[header_len .. header_len + payload.len], payload);
    return buffer[0 .. header_len + payload.len];
}

/// Parses one complete frame. Returned payloads borrow `frame`.
pub fn decode(frame: []const u8) ?Request {
    if (frame.len < header_len or frame[0] != magic) return null;
    const payload_len = std.mem.readInt(u16, frame[2..4], .little);
    if (frame.len != header_len + payload_len) return null;
    const payload = frame[header_len..];
    return switch (frame[1]) {
        0 => if (payload.len == 0) .activate else null,
        1 => if (manifest.validEntry(payload)) .{ .open_deep_link = payload } else null,
        2 => if (manifest.validIdentifier(payload, 64)) .{ .new_window = payload } else null,
        else => null,
    };
}
