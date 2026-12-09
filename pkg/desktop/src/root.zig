//! Optional desktop API. Import separately from the Portico HTTP framework.
pub const Options = @import("options.zig").Options;
pub const Frontend = @import("options.zig").Frontend;
pub const Security = @import("options.zig").Security;
pub const Error = @import("error.zig").Error;
pub const errorCode = @import("error.zig").errorCode;

pub const Manifest = @import("manifest.zig").Manifest;
pub const WindowSpec = @import("manifest.zig").WindowSpec;
pub const Icon = @import("manifest.zig").Icon;
pub const Target = @import("manifest.zig").Target;
pub const PackageMetadata = @import("manifest.zig").PackageMetadata;
pub const validateManifest = @import("manifest.zig").validateManifest;

pub const Capability = @import("capability.zig").Capability;
pub const Permission = @import("capability.zig").Permission;
pub const Permissions = @import("capability.zig").Permissions;
pub const CapabilityStatus = @import("capability.zig").CapabilityStatus;
pub const capabilityStatus = @import("capability.zig").capabilityStatus;
pub const capabilityCode = @import("capability.zig").capabilityCode;
