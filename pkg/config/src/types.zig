const std = @import("std");
const Allocator = std.mem.Allocator;

pub const Error = error{
    InvalidConfig,
    InvalidValue,
    SecretInFile,
} || Allocator.Error;

pub const LoadOptions = struct {
    dir: []const u8 = "config",
    profile: []const u8 = "",
    env_prefix: []const u8 = "APP_",
    allow_secrets_in_file: bool = false,
    args: []const []const u8 = &.{},
};

pub const Diag = struct {
    message: []const u8 = "",
    path: []const u8 = "",
    line: u32 = 0,
    column: u32 = 0,
};
