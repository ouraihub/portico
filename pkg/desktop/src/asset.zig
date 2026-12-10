//! Exact, application-declared routes for immutable embedded resources.
const std = @import("std");
const validEntry = @import("manifest.zig").validEntry;

/// All strings and bytes are borrowed from compile-time application data.
pub const Asset = struct {
    path: []const u8,
    mime: []const u8,
    bytes: []const u8,
    cache_control: []const u8 = "no-cache",
};

/// Validates exact resource paths; never reads the filesystem or matches wildcards.
pub fn AssetTable(comptime assets: []const Asset) type {
    const map = comptime blk: {
        @setEvalBranchQuota(100_000);
        var entries: [assets.len]struct { []const u8, Asset } = undefined;
        for (assets, 0..) |asset, i| {
            if (!validEntry(asset.path) or
                (asset.path.len > 1 and std.mem.endsWith(u8, asset.path, "/")))
                @compileError("desktop asset: invalid resource path");
            for (assets[0..i]) |previous| {
                if (std.mem.eql(u8, previous.path, asset.path))
                    @compileError("desktop asset: duplicate resource path");
            }
            entries[i] = .{ asset.path, asset };
        }
        break :blk std.StaticStringMap(Asset).initComptime(entries);
    };
    return struct {
        /// Find an exact resource; returned bytes retain their static lifetime.
        pub fn get(path: []const u8) ?Asset {
            return map.get(path);
        }

        /// Register GET routes with the supplied Portico API. The caller can
        /// also register explicit SPA entries backed by the same HTML asset.
        pub fn routes(comptime portico: type) [assets.len]type {
            comptime {
                var result: [assets.len]type = undefined;
                for (assets, 0..) |asset, i| {
                    const registered = map.get(asset.path).?;
                    const Handler = portico.EmbeddedWithCache(
                        registered.mime,
                        registered.bytes,
                        registered.cache_control,
                    );
                    result[i] = portico.get(asset.path, Handler.serve);
                }
                return result;
            }
        }
    };
}
