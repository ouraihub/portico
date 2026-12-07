const std = @import("std");
const Io = std.Io;

// Bound idle memory; active connections still own their buffers exclusively.
pub const BufferPool = struct {
    mutex: Io.Mutex = .init,
    idle: [8][]u8 = undefined,
    len: usize = 0,

    pub fn acquire(self: *BufferPool, io: Io, allocator: std.mem.Allocator, size: usize) ![]u8 {
        self.mutex.lockUncancelable(io);
        if (self.len != 0) {
            self.len -= 1;
            const buf = self.idle[self.len];
            self.mutex.unlock(io);
            // Options normally remain unchanged; never reuse an incompatible buffer.
            if (buf.len / 2 == size) return buf;
            allocator.free(buf);
        } else self.mutex.unlock(io);
        return allocator.alloc(u8, try std.math.mul(usize, size, 2));
    }

    pub fn release(self: *BufferPool, io: Io, allocator: std.mem.Allocator, buf: []u8) void {
        self.mutex.lockUncancelable(io);
        if (self.len < self.idle.len) {
            self.idle[self.len] = buf;
            self.len += 1;
            self.mutex.unlock(io);
        } else {
            self.mutex.unlock(io);
            allocator.free(buf);
        }
    }

    // Call after all connections have finished.
    pub fn deinit(self: *BufferPool, allocator: std.mem.Allocator) void {
        for (self.idle[0..self.len]) |buf| allocator.free(buf);
    }
};
