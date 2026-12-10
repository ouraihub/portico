const std = @import("std");
const linux = std.os.linux;
const Error = @import("../../error.zig").Error;
const protocol = @import("../../instance_request.zig");
const Self = @This();

pub const Request = protocol.Request;

const socket_flags = linux.SOCK.NONBLOCK | linux.SOCK.CLOEXEC;
const timeout_ns = 250 * std.time.ns_per_ms;
const Peer = struct { fd: linux.fd_t, deadline: u64 };
const Credentials = extern struct { pid: linux.pid_t, uid: linux.uid_t, gid: linux.gid_t };
const stat_fields: linux.STATX = .{ .TYPE = true, .MODE = true, .UID = true, .NLINK = true };

uid: linux.uid_t,
dir: linux.fd_t,
key: [64:0]u8,
lock: ?linux.fd_t,
listener: ?linux.fd_t = null,
peer: ?Peer = null,

fn fd(result: usize) Error!linux.fd_t {
    if (linux.errno(result) != .SUCCESS) return error.PlatformFailure;
    return @intCast(result);
}

fn stat(dir: linux.fd_t, path: [*:0]const u8, flags: u32, info: *linux.Statx) linux.E {
    const status = linux.errno(linux.statx(dir, path, flags, stat_fields, info));
    if (status == .SUCCESS and !(info.mask.TYPE and info.mask.MODE and info.mask.UID and info.mask.NLINK)) return .IO;
    return status;
}

fn userDirectory(uid: linux.uid_t) Error!linux.fd_t {
    const flags: linux.O = .{ .DIRECTORY = true, .NOFOLLOW = true, .CLOEXEC = true, .PATH = true };
    const tmp = try fd(linux.openat(linux.AT.FDCWD, "/tmp", flags, 0));
    defer _ = linux.close(tmp);
    var info: linux.Statx = undefined;
    if (stat(tmp, "", linux.AT.EMPTY_PATH, &info) != .SUCCESS or info.uid != 0 or
        (info.mode & 0o022 != 0 and info.mode & linux.S.ISVTX == 0)) return error.PlatformFailure;

    var storage: [32]u8 = undefined;
    const name = std.mem.printSentinel(&storage, "portico-instance-{d}", .{uid}, 0) catch unreachable;
    switch (linux.errno(linux.mkdirat(tmp, name, 0o700))) {
        .SUCCESS, .EXIST => {},
        else => return error.PlatformFailure,
    }
    const dir = try fd(linux.openat(tmp, name, flags, 0));
    errdefer _ = linux.close(dir);
    if (stat(dir, "", linux.AT.EMPTY_PATH, &info) != .SUCCESS or info.uid != uid or info.mode & 0o777 != 0o700)
        return error.PlatformFailure;
    return dir;
}

/// Hold one persistent lock inode per user and app. Closing the fd (including on crash)
/// releases the lock; never unlink it, or concurrent launches could lock different inodes.
pub fn acquire(_: std.mem.Allocator, app_id: []const u8) Error!Self {
    if (!@import("../../manifest.zig").validAppId(app_id)) return error.PlatformFailure;
    const uid = linux.geteuid();
    const dir = try userDirectory(uid);
    errdefer _ = linux.close(dir);

    var lower: [128]u8 = undefined;
    var digest: [32]u8 = undefined;
    std.crypto.hash.sha2.Sha256.hash(std.ascii.lowerString(&lower, app_id), &digest, .{});
    var key: [64:0]u8 = undefined;
    @memcpy(key[0..64], &std.fmt.bytesToHex(digest, .lower));
    key[64] = 0;
    const lock = try fd(linux.openat(dir, &key, .{
        .ACCMODE = .RDWR,
        .CREAT = true,
        .NOFOLLOW = true,
        .CLOEXEC = true,
        .NONBLOCK = true,
    }, 0o600));
    errdefer _ = linux.close(lock);
    var info: linux.Statx = undefined;
    if (stat(lock, "", linux.AT.EMPTY_PATH, &info) != .SUCCESS or !linux.S.ISREG(info.mode) or
        info.uid != uid or info.mode & 0o077 != 0 or info.nlink != 1) return error.PlatformFailure;
    switch (linux.errno(linux.flock(lock, std.posix.LOCK.EX | std.posix.LOCK.NB))) {
        .SUCCESS => return .{ .uid = uid, .dir = dir, .key = key, .lock = lock },
        .AGAIN => {
            _ = linux.close(lock);
            return .{ .uid = uid, .dir = dir, .key = key, .lock = null };
        },
        else => return error.PlatformFailure,
    }
}

pub fn isOwner(self: *const Self) bool {
    return self.lock != null;
}

/// Linux activation is queued for the owner's UI pump, not performed by the launcher.
pub fn activateExisting(self: *const Self) bool {
    self.send(.activate) catch return false;
    return true;
}

fn address(self: *const Self, addr: *linux.sockaddr.un) linux.socklen_t {
    addr.* = .{ .path = @splat(0) };
    // Resolve in the already validated private directory, not by reopening its name.
    const path = std.mem.printSentinel(&addr.path, "/proc/self/fd/{d}/{s}.sock", .{ self.dir, &self.key }, 0) catch unreachable;
    return @intCast(@offsetOf(linux.sockaddr.un, "path") + path.len + 1);
}

fn removeSocket(self: *const Self) Error!void {
    var name: [70]u8 = undefined;
    const path = std.mem.printSentinel(&name, "{s}.sock", .{&self.key}, 0) catch unreachable;
    var info: linux.Statx = undefined;
    switch (stat(self.dir, path, linux.AT.SYMLINK_NOFOLLOW, &info)) {
        .NOENT => return,
        .SUCCESS => if (info.uid != self.uid or !linux.S.ISSOCK(info.mode)) return error.PlatformFailure,
        else => return error.PlatformFailure,
    }
    if (linux.errno(linux.unlinkat(self.dir, path, 0)) != .SUCCESS) return error.PlatformFailure;
}

fn socket() Error!linux.fd_t {
    return fd(linux.socket(linux.AF.UNIX, linux.SOCK.SEQPACKET | socket_flags, 0));
}

pub fn listen(self: *Self) Error!void {
    if (!self.isOwner()) return error.PlatformFailure;
    if (self.listener != null) return;
    const listener = try socket();
    errdefer _ = linux.close(listener);
    // Only the lock holder can remove the previous owner's socket.
    try self.removeSocket();
    var addr: linux.sockaddr.un = undefined;
    const len = self.address(&addr);
    if (linux.errno(linux.bind(listener, @ptrCast(&addr), len)) != .SUCCESS) return error.PlatformFailure;
    errdefer self.removeSocket() catch {};
    if (linux.errno(linux.listen(listener, 16)) != .SUCCESS) return error.PlatformFailure;
    self.listener = listener;
}

fn sameUser(sock: linux.fd_t, uid: linux.uid_t) bool {
    var cred: Credentials = undefined;
    var len: linux.socklen_t = @sizeOf(Credentials);
    return linux.errno(linux.getsockopt(sock, linux.SOL.SOCKET, linux.SO.PEERCRED, std.mem.asBytes(&cred), &len)) == .SUCCESS and
        len == @sizeOf(Credentials) and cred.uid == uid;
}

fn nowNs() Error!u64 {
    var ts: linux.timespec = undefined;
    if (linux.errno(linux.clock_gettime(.MONOTONIC, &ts)) != .SUCCESS) return error.PlatformFailure;
    return @as(u64, @intCast(ts.sec)) * std.time.ns_per_s + @as(u64, @intCast(ts.nsec));
}

pub fn send(self: *const Self, request: Request) Error!void {
    if (self.isOwner()) return error.PlatformFailure;
    var frame: [protocol.max_frame]u8 = undefined;
    const bytes = protocol.encode(&frame, request) orelse return error.PlatformFailure;
    const client = try socket();
    defer _ = linux.close(client);
    var addr: linux.sockaddr.un = undefined;
    const len = self.address(&addr);
    const deadline = try nowNs() + timeout_ns;
    while (true) {
        switch (linux.errno(linux.connect(client, &addr, len))) {
            .SUCCESS => break,
            // The owner may still be starting, or its nonblocking listen queue may be full.
            .NOENT, .CONNREFUSED, .AGAIN, .INTR => {},
            else => return error.PlatformFailure,
        }
        const now = try nowNs();
        if (now >= deadline) return error.PlatformFailure;
        _ = linux.nanosleep(&.{ .sec = 0, .nsec = @intCast(@min(deadline - now, 10 * std.time.ns_per_ms)) }, null);
    }
    if (!sameUser(client, self.uid)) return error.PlatformFailure;
    if (linux.sendto(client, bytes.ptr, bytes.len, linux.MSG.NOSIGNAL, null, 0) != bytes.len)
        return error.PlatformFailure;
}

fn acceptPeer(listener: linux.fd_t, uid: linux.uid_t) ?Peer {
    const client = fd(linux.accept4(listener, null, null, socket_flags)) catch return null;
    if (sameUser(client, uid)) {
        if (nowNs() catch null) |now| return .{ .fd = client, .deadline = now + timeout_ns };
    }
    _ = linux.close(client);
    return null;
}

/// Pump once on the UI thread. Payloads borrow `buffer`.
pub fn take(self: *Self, buffer: *[protocol.max_frame]u8) ?Request {
    const listener = self.listener orelse return null;
    const peer = self.peer orelse acceptPeer(listener, self.uid) orelse return null;
    // A sender can be preempted between connect and send. Keep it briefly without blocking.
    // SEQPACKET preserves frame boundaries; TRUNC reports oversized packets without accepting a prefix.
    const count = linux.recvfrom(peer.fd, buffer, buffer.len, linux.MSG.TRUNC, null, null);
    if (linux.errno(count) == .AGAIN) {
        if ((nowNs() catch peer.deadline) < peer.deadline) {
            self.peer = peer;
            return null;
        }
    }
    _ = linux.close(peer.fd);
    self.peer = null;
    if (count > buffer.len) return null;
    return protocol.decode(buffer[0..count]);
}

pub fn deinit(self: *Self) void {
    if (self.peer) |peer| _ = linux.close(peer.fd);
    if (self.listener) |listener| {
        _ = linux.close(listener);
        self.removeSocket() catch {};
    }
    if (self.lock) |lock| _ = linux.close(lock);
    _ = linux.close(self.dir);
    self.* = undefined;
}
