//! 跨层基础契约：分页、错误码表、字段校验、错误响应体。
//!
//! 依赖方向：core → std。不依赖 HTTP 框架、数据库或任何业务模块，
//! 因此 controller、service、dao 三层都可以引用它。

pub const pagination = @import("pagination.zig");
pub const errors = @import("errors.zig");
pub const validation = @import("validation.zig");
pub const response = @import("response.zig");

pub const PageQuery = pagination.PageQuery;
pub const PageResult = pagination.PageResult;
pub const ErrorEntry = errors.ErrorEntry;
pub const ErrorCatalog = errors.ErrorCatalog;
pub const CatalogOptions = errors.CatalogOptions;
pub const ErrorCatalogOpts = errors.ErrorCatalogOpts;
pub const assertUniqueCodes = errors.assertUniqueCodes;
pub const framework_error_names = errors.framework_error_names;
pub const FieldError = validation.FieldError;
pub const ValidationErrors = validation.ValidationErrors;
pub const ErrorResponse = response.ErrorResponse;
