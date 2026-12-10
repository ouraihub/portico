//! Host selection without importing platform handles on other targets.
const builtin = @import("builtin");
pub const windows = builtin.os.tag == .windows and builtin.cpu.arch == .x86_64;
pub const linux = builtin.os.tag == .linux and builtin.cpu.arch == .x86_64 and @import("desktop_build_options").webkitgtk;
pub const available = windows or linux;
pub const SingleInstance = if (windows) @import("host/windows/single_instance.zig") else if (linux) @import("host/linux/single_instance.zig") else void;

/// The Windows implementation requires the explicitly supplied WebView2 SDK at build time.
pub const Host = if (windows) @import("host/windows/webview2.zig") else if (linux) @import("host/linux/webview.zig") else void;
