const Error = @import("../../error.zig").Error;
const Placement = @import("../../window_state.zig").State;

pub const View = opaque {};
extern fn portico_linux_focus(*View) void;
extern fn portico_linux_resize(*View, c_int, c_int) void;
extern fn portico_linux_geometry(*View, *c_int, *c_int, *c_int, *c_int, *c_int, *c_int) void;

pub const Window = struct {
    view: ?*View = null,
    closing: bool = false,
    min_width: i32,
    min_height: i32,
    restore_maximized: bool = false,

    pub fn geometry(w: *const Window) struct { width: i32, height: i32, normal_width: i32, normal_height: i32, maximized: bool, focused: bool } {
        var width: c_int = 0;
        var height: c_int = 0;
        var normal_width: c_int = 0;
        var normal_height: c_int = 0;
        var max: c_int = 0;
        var active: c_int = 0;
        if (w.view) |view| portico_linux_geometry(view, &width, &height, &normal_width, &normal_height, &max, &active);
        return .{ .width = width, .height = height, .normal_width = normal_width, .normal_height = normal_height, .maximized = max != 0, .focused = active != 0 };
    }

    pub fn focus(w: *Window) Error!void {
        portico_linux_focus(w.view orelse return error.WindowClosed);
    }

    pub fn capturePlacement(w: *const Window) ?Placement {
        if (w.view == null) return null;
        const g = w.geometry();
        return .{ .left = 0, .top = 0, .right = g.normal_width, .bottom = g.normal_height, .maximized = g.maximized };
    }

    pub fn restorePlacement(w: *Window, state: Placement) void {
        const view = w.view orelse return;
        if (!state.valid()) return;
        const width = @as(i64, state.right) - state.left;
        const height = @as(i64, state.bottom) - state.top;
        if (width < w.min_width or height < w.min_height) return;
        // Wayland leaves placement to the compositor; restore dimensions only.
        portico_linux_resize(view, @intCast(width), @intCast(height));
        w.restore_maximized = state.maximized;
    }
};
