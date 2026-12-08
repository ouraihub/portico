//! 响应层：错误类型、状态码映射、响应写入。

pub const errors = @import("errors.zig");
pub const problem = @import("problem.zig");
pub const writer = @import("writer.zig");
pub const html = @import("html.zig");
pub const SeeOther = @import("see_other.zig").SeeOther;
pub const Embedded = @import("embedded.zig").Embedded;
pub const EmbeddedWithCache = @import("embedded.zig").EmbeddedWithCache;

pub const Status = errors.Status;
pub const Error = errors.Error;
pub const builtin = errors.builtin;
pub const entryOf = errors.entryOf;
pub const statusOf = errors.statusOf;
pub const carrierOf = errors.carrierOf;
pub const isClientError = errors.isClientError;
pub const max_error_body = problem.max_error_body;
pub const writeProblem = problem.writeProblem;
pub const writeError = problem.writeError;
pub const Json = writer.Json;
pub const Status2 = writer.Status2;
pub const Created = writer.Created;
pub const Accepted = writer.Accepted;
pub const Text = writer.Text;
pub const NoContent = writer.NoContent;
pub const Writer = writer.Writer;
pub const writeResponse = writer.writeResponse;
