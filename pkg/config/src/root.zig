//! 配置层：从 ZON 文件、环境变量、命令行合并出用户定义的配置结构体。
//!
//! 依赖方向：config → std。

pub const types = @import("types.zig");
pub const file = @import("file.zig");
pub const environment = @import("environment.zig");
pub const arguments = @import("arguments.zig");

pub const Error = types.Error;
pub const LoadOptions = types.LoadOptions;
pub const Diag = types.Diag;
pub const loadFromFile = file.loadFromFile;
pub const overlayFromFile = file.overlayFromFile;
pub const envKey = environment.envKey;
pub const isSensitiveField = environment.isSensitiveField;
pub const findSecretInConfig = environment.findSecretInConfig;
pub const processArgs = environment.processArgs;
pub const applyEnv = environment.applyEnv;
pub const parseValue = environment.parseValue;
pub const applyArgs = arguments.applyArgs;
