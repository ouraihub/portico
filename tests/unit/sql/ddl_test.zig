//! Compile-time DDL generation tests: Table.create / drop / truncate.
const std = @import("std");
const sql = @import("portico_sql");
const testing = std.testing;

const User = struct {
    id: u64,
    name: []const u8,
    email: []const u8,
    age: u32,
    active: bool,
    password_hash: [64]u8,
    bio: ?[]const u8,

    pub const table = "users";
    pub const primary_key = "id";
};

// ── MySQL DDL ──

test "mysql: create table" {
    const ddl = sql.Table(User, .mysql);
    try testing.expectEqualStrings(
        "CREATE TABLE IF NOT EXISTS users (" ++
            "id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY, " ++
            "name VARCHAR(255) NOT NULL, " ++
            "email VARCHAR(255) NOT NULL, " ++
            "age INT NOT NULL, " ++
            "active TINYINT(1) NOT NULL DEFAULT 0, " ++
            "password_hash CHAR(64) NOT NULL, " ++
            "bio VARCHAR(255) NULL" ++
            ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
        ddl.create,
    );
}

test "mysql: drop table" {
    const ddl = sql.Table(User, .mysql);
    try testing.expectEqualStrings("DROP TABLE IF EXISTS users", ddl.drop);
}

test "mysql: truncate table" {
    const ddl = sql.Table(User, .mysql);
    try testing.expectEqualStrings("TRUNCATE TABLE users", ddl.truncate);
}

// ── SQLite DDL ──

test "sqlite: create table" {
    const ddl = sql.Table(User, .sqlite);
    try testing.expectEqualStrings(
        "CREATE TABLE IF NOT EXISTS users (" ++
            "id INTEGER PRIMARY KEY, " ++
            "name TEXT NOT NULL, " ++
            "email TEXT NOT NULL, " ++
            "age INTEGER NOT NULL, " ++
            "active INTEGER NOT NULL DEFAULT 0, " ++
            "password_hash TEXT NOT NULL, " ++
            "bio TEXT NULL" ++
            ")",
        ddl.create,
    );
}

test "sqlite: truncate uses DELETE" {
    const ddl = sql.Table(User, .sqlite);
    try testing.expectEqualStrings("DELETE FROM users", ddl.truncate);
}

// ── SQL Server DDL ──

test "mssql: create table" {
    const ddl = sql.Table(User, .mssql);
    try testing.expectEqualStrings(
        "IF OBJECT_ID(N'users', N'U') IS NULL BEGIN CREATE TABLE users (" ++
            "id BIGINT NOT NULL IDENTITY(1,1) PRIMARY KEY, " ++
            "name VARCHAR(255) NOT NULL, " ++
            "email VARCHAR(255) NOT NULL, " ++
            "age INT NOT NULL, " ++
            "active BIT NOT NULL DEFAULT 0, " ++
            "password_hash CHAR(64) NOT NULL, " ++
            "bio VARCHAR(255) NULL" ++
            ") END",
        ddl.create,
    );
}
