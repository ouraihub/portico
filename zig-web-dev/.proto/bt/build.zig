const std = @import("std");
pub fn build(b: *std.Build) void {
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});
    const web = b.addModule("web", .{
        .root_source_file = b.path("src/root.zig"),
        .target = target,
        .optimize = optimize,
    });
    const unit = b.addTest(.{ .root_module = web });
    const run_unit = b.addRunArtifact(unit);
    const hello = b.addExecutable(.{
        .name = "hello",
        .root_module = b.createModule(.{
            .root_source_file = b.path("examples/hello/main.zig"),
            .target = target,
            .optimize = optimize,
        }),
    });
    hello.root_module.addImport("web", web);
    b.installArtifact(hello);
    const t = b.step("test", "unit");
    t.dependOn(&run_unit.step);
}
