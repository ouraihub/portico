const std = @import("std");
const Io = std.Io;

/// Run once, then retry eligible failures once per supplied delay. Uses the
/// caller's Io and never starts a task. Only retry repeatable operations;
/// each failed attempt must clean up its own resources before returning.
pub fn retry(
    io: Io,
    delays: []const Io.Duration,
    comptime should_retry: fn (anyerror) bool,
    comptime run: anytype,
    args: std.meta.ArgsTuple(@TypeOf(run)),
) RetryResult(@typeInfo(@TypeOf(run)).@"fn".return_type.?) {
    var attempt: usize = 0;
    while (true) : (attempt += 1) {
        try io.checkCancel();
        return @call(.auto, run, args) catch |err| {
            if (err == error.Canceled or attempt == delays.len or !should_retry(err)) return err;
            try io.sleep(delays[attempt], .awake);
            continue;
        };
    }
}

fn RetryResult(comptime Result: type) type {
    const result = @typeInfo(Result).error_union;
    return (result.error_set || Io.Cancelable)!result.payload;
}
