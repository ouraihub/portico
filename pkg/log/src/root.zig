//! 日志层：结构化事件、字段白名单、输出 sink。
const types = @import("types.zig");
const sink = @import("sink.zig");
const logger = @import("logger.zig");
const redact = @import("redact.zig");

pub const Level = types.Level;
pub const LevelControl = types.LevelControl;
pub const Safe = types.Safe;
pub const TraceId = types.TraceId;
pub const isLoggable = types.isLoggable;
pub const validateEventName = types.validateEventName;

pub const Sink = sink.Sink;
pub const WriterSink = sink.WriterSink;
pub const CapturingSink = sink.CapturingSink;
pub const RotatingFileSink = sink.RotatingFileSink;
pub const Logger = logger.Logger;

pub const RedactMode = redact.RedactMode;
pub const redacted_value = redact.redacted_value;
pub const isSensitiveKey = redact.isSensitiveKey;
pub const redactValue = redact.redactValue;
