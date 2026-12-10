//! Optional desktop API. Import separately from the Portico HTTP framework.
const builtin = @import("builtin");
const backend = @import("host.zig");

comptime {
    if (backend.windows)
        _ = @import("host/windows/bridge.zig");
}

pub const testing = if (builtin.is_test) struct {
    pub const shellText = if (backend.windows) @import("host/windows/shell_events.zig").boundedText else void;
    pub const linuxEnabled = backend.linux;
    pub const linuxInstance = if (backend.linux) backend.SingleInstance else void;
    pub const nativeServices = backend.available;
    pub const openExternal = @import("services.zig").openExternal;
    pub const windowState = @import("window_state.zig");
    pub const instanceProtocol = @import("instance_request.zig");
} else struct {};

pub const Options = @import("options.zig").Options;
pub const Frontend = @import("options.zig").Frontend;
pub const Security = @import("options.zig").Security;
pub const Error = @import("error.zig").Error;
pub const errorCode = @import("error.zig").errorCode;
pub const Runtime = @import("runtime.zig").Runtime;
pub const RuntimeState = @import("runtime.zig").RuntimeState;
pub const WindowId = @import("window.zig").WindowId;
pub const Window = @import("window.zig").Window;
pub const Paths = @import("paths.zig").Paths;
pub const Services = @import("services.zig").Services;
pub const Clipboard = @import("services.zig").Clipboard;
pub const Dialogs = @import("services.zig").Dialogs;
pub const Notifications = @import("services.zig").Notifications;
pub const Tray = @import("services.zig").Tray;
pub const Shortcuts = @import("services.zig").Shortcuts;
pub const Capabilities = @import("capability.zig").Capabilities;
/// Native-only clipboard write; never sends text through a WebView.
/// On Linux, call on the GTK UI thread.
pub const writeClipboardText = if (backend.windows)
    @import("host/windows/clipboard.zig").writeText
else if (backend.linux)
    @import("host/linux/services.zig").writeText
else
    struct {
        fn write(_: []const u8) Error!void {
            return error.UnsupportedPlatform;
        }
    }.write;
pub const httpOperations = @import("http_bridge.zig").httpOperations;
pub const SingleInstance = if (backend.available)
    backend.SingleInstance
else
    struct {
        pub fn acquire(_: @import("std").mem.Allocator, _: []const u8) Error!@This() {
            return error.UnsupportedPlatform;
        }
    };
pub const InstanceRequest = @import("instance_request.zig").Request;
pub const Asset = @import("asset.zig").Asset;
pub const AssetTable = @import("asset.zig").AssetTable;
pub const security = @import("security.zig");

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
pub const Bridge = @import("bridge.zig").Bridge;
pub const BridgeCommand = @import("bridge.zig").BridgeCommand;
pub const BridgeErrorCode = @import("bridge.zig").ErrorCode;
pub const bridge = @import("bridge.zig");
