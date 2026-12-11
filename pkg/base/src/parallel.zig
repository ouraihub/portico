const std = @import("std");
const Io = std.Io;

pub const BatchStats = struct { workers_started: usize = 0 };

/// Runs a finite batch on the caller's Io. An index is claimed at most once;
/// completion order is unspecified. A slot is exclusive for a callback's duration.
/// The caller owns inputs and results, and must keep them alive through return.
/// If extra concurrency is unavailable, the started workers drain the batch.
/// Cancellation stops dispatch and joins workers, but does not undo completed work.
pub fn parallelFor(
    io: Io,
    count: usize,
    limit: usize,
    context: anytype,
    comptime visit: fn (@TypeOf(context), usize, usize) Io.Cancelable!void,
) (Io.Cancelable || error{InvalidConcurrency})!BatchStats {
    if (limit == 0) return error.InvalidConcurrency;
    try io.checkCancel();
    if (count == 0) return .{};
    const Queue = struct {
        mutex: Io.Mutex = .init,
        next: usize = 0,
        canceled: bool = false,

        fn claim(queue: *@This(), runtime: Io, len: usize) Io.Cancelable!?usize {
            try queue.mutex.lock(runtime);
            defer queue.mutex.unlock(runtime);
            try runtime.checkCancel();
            if (queue.canceled or queue.next == len) return null;
            const index = queue.next;
            queue.next += 1;
            return index;
        }

        fn work(queue: *@This(), runtime: Io, len: usize, ctx: @TypeOf(context), slot: usize) Io.Cancelable!void {
            errdefer {
                queue.mutex.lockUncancelable(runtime);
                defer queue.mutex.unlock(runtime);
                queue.canceled = true;
            }
            while (try queue.claim(runtime, len)) |index| try visit(ctx, index, slot);
        }
    };
    var queue: Queue = .{};
    var group: Io.Group = .init;
    defer group.cancel(io);
    var stats: BatchStats = .{ .workers_started = 1 };
    for (1..@min(count, limit)) |slot| {
        group.concurrent(io, Queue.work, .{ &queue, io, count, context, slot }) catch break;
        stats.workers_started += 1;
    }
    try queue.work(io, count, context, 0);
    try group.await(io);
    try io.checkCancel();
    if (queue.canceled) return error.Canceled;
    return stats;
}
