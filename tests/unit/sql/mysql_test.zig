//! Offline checks for MySQL address validation and wire encoding.
const std = @import("std");
const Io = std.Io;
const myzql = @import("myzql");
const Conn = myzql.conn.Conn;
const PreparedStatement = myzql.result.PreparedStatement;
const constants = myzql.constants;
const root = @import("portico_sql");
const driver = root.Db(.mysql).testing;
const validatedAddress = driver.address;
const writeParameterPacket = driver.writePacket;

test "plaintext MySQL accepts only loopback and pins localhost" {
    const testing = std.testing;
    const address = try validatedAddress(.{ .host = "LOCALHOST." });
    try testing.expectEqual(Io.net.Ip4Address.loopback(3306), address.ip.ip4);
    try testing.expectEqual(Io.net.Ip6Address.loopback(3306), (try validatedAddress(.{ .host = "[::1]" })).ip.ip6);
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "localhost.example" }));
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "192.0.2.1" }));
    try testing.expectError(error.InvalidConfiguration, validatedAddress(.{ .host = "example.com:3306", .tls = true }));
}

test "Blob bind encodes binary, empty and NULL separately" {
    const testing = std.testing;
    const Column = myzql.protocol.column_definition.ColumnDefinition41;
    var columns: [4]Column = undefined;
    var conn: Conn = undefined;
    conn.capabilities = 0;
    var transport: myzql.transport.Transport = undefined;
    conn.writer = .init(testing.allocator, &transport);
    defer conn.writer.deinit();
    var stmt: PreparedStatement = undefined;
    stmt.params = &columns;
    stmt.prep_ok.statement_id = 0;
    try writeParameterPacket(&conn, &stmt, .{ root.Blob{ .bytes = "\x00\xff" }, @as(?root.Blob, .{ .bytes = "" }), @as(?root.Blob, null), 42 });
    try testing.expectEqual(@as(u8, 0b100), conn.writer.buf[14]);
    const blob_type = @backingInt(constants.EnumFieldType.MYSQL_TYPE_BLOB);
    try testing.expectEqualSlices(u8, &.{ blob_type, 0, blob_type, 0, blob_type, 0 }, conn.writer.buf[16..22]);
    try testing.expectEqualSlices(u8, &.{ 2, 0, 255, 0 }, conn.writer.buf[24..28]);
}
