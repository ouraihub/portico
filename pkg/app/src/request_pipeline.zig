const std = @import("std");
const router = @import("router");
const extract = @import("extract");
const middleware_mod = @import("middleware");
const response = @import("response");
const core = @import("core");
const log = @import("log");
const Param = router.pattern.Param;
const Entry = router.declaration.Entry;

/// 请求读取状态：把 `std.http.Server.Request` 适配成提取器需要的回调。
const RequestState = struct {
    req: *std.http.Server.Request,
    head_bytes: []const u8,
    body_limit: usize,
    fn header(ctx: *anyopaque, name: []const u8) ?[]const u8 {
        const self: *RequestState = @ptrCast(@alignCast(ctx));
        var it = std.http.HeaderIterator.init(self.head_bytes);
        while (it.next()) |h| {
            if (std.ascii.eqlIgnoreCase(h.name, name)) return h.value;
        }
        return null;
    }

    fn readBody(ctx: *anyopaque, allocator: std.mem.Allocator) extract.Error![]const u8 {
        const self: *RequestState = @ptrCast(@alignCast(ctx));

        var buf: [4096]u8 = undefined;
        const body_reader = self.req.readerExpectContinue(&buf) catch return error.BadRequest;
        return body_reader.allocRemaining(allocator, .limited(self.body_limit)) catch |err| switch (err) {
            error.OutOfMemory => return error.OutOfMemory,
            error.StreamTooLong => return error.PayloadTooLarge,
            else => return error.BadRequest,
        };
    }
};

/// 从请求 target 取 query 部分（不含 `?`）。
fn queryOf(target: []const u8) []const u8 {
    const i = std.mem.indexOfScalar(u8, target, '?') orelse return "";
    return target[i + 1 ..];
}

/// 一次请求的调用上下文。作为 handler 的 `*CallInfo` 形参注入。
pub const CallInfo = struct {
    req: *std.http.Server.Request,
    params: []const Param,
    template: []const u8,
    /// handler 是否已经写过响应。M3 的返回值分派会设置它。
    written: bool = false,
};

/// 请求级错误详情：业务错误条目与字段校验错误。放在请求帧上，
/// 生命周期覆盖整个请求（中间件链返回后写错误响应时仍可读）。
const Problem = struct {
    entry: ?core.ErrorEntry = null,
    validation: core.ValidationErrors = .{},
    status: std.http.Status = .ok,
};

pub fn Pipeline(comptime State: type, comptime middleware: []const type, comptime request_logging: bool, comptime quiet_routes: []const []const u8) type {
    return struct {
        /// `Dispatch.invoke` 的实现：建立请求上下文并调用 handler。
        pub fn invokeEntry(
            context: *anyopaque,
            entry: *const Entry,
            req: *std.http.Server.Request,
            params: []const Param,
            template: []const u8,
            arena: std.mem.Allocator,
        ) void {
            const self: *State = @ptrCast(@alignCast(context));
            const start = if (request_logging and self.logger.sink != null)
                std.Io.Clock.Timestamp.now(self.io, .awake)
            else
                null;

            const original = req.head_buffer;
            // The HTTP reader reuses this buffer while reading the body.
            const head = if (entry.consumes_body) arena.dupe(u8, original) catch {
                var buf: [256]u8 = undefined;
                return response.writeError(req, error.OutOfMemory, "", &buf);
            } else original;
            var stable_params: [router.table.max_params]Param = undefined;
            const routed_params = if (entry.consumes_body) blk: {
                for (params, stable_params[0..params.len]) |param, *stable| {
                    const offset = @intFromPtr(param.value.ptr) - @intFromPtr(original.ptr);
                    stable.* = .{ .name = param.name, .value = head[offset..][0..param.value.len] };
                }
                break :blk stable_params[0..params.len];
            } else params;
            const target_offset = @intFromPtr(req.head.target.ptr) - @intFromPtr(original.ptr);
            var req_state: RequestState = .{ .req = req, .head_bytes = head, .body_limit = self.server.opts.body_limit };
            var problem: Problem = .{};
            const parts: extract.Parts = .{
                .params = routed_params,
                .query_raw = queryOf(head[target_offset..][0..req.head.target.len]),
                .header_fn = RequestState.header,
                .header_ctx = &req_state,
                .body_fn = RequestState.readBody,
                .body_ctx = &req_state,
                .body_limit = self.server.opts.body_limit,
                .validation = &problem.validation,
                .allocator = arena,
            };

            // trace id 的存储放在本帧上，生命周期覆盖整条链（含写错误响应）
            var trace: middleware_mod.TraceStorage = .{};

            // 链尾数据：链只会把 `*Context` 传下去，
            // 所以 entry/req/arena 这些必须由一个稳定地址承载。
            var leaf: Leaf = .{
                .state = self,
                .entry = entry,
                .req = req,
                .parts = &parts,
                .params = routed_params,
                .template = template,
                .arena = arena,
                .trace = &trace,
                .problem = &problem,
            };

            var chain_ctx: middleware_mod.Context = .{
                .parts = &parts,
                .template = template,
                .method = req.head.method,
                .params = routed_params,
                .allocator = arena,
                .shutdown = &self.shutdown,
                .io = self.io,
                .trace_storage = &trace,
            };

            const result = runChain(&leaf, &chain_ctx);

            const method = chain_ctx.method;
            const trace_id = if (trace.set) trace.hex[0..32] else "";
            if (result) |_| {
                if (start) |t| logRequest(self, t, trace, method, template, problem.status, null);
            } else |err| {
                const entry_out = problem.entry orelse response.entryOf(err);
                if (start) |t| logRequest(self, t, trace, method, template, entry_out.status, err);
                // Keep the status and trace even if the detailed error does not fit.
                const buf = arena.alloc(u8, response.max_error_body) catch {
                    var small: [256]u8 = undefined;
                    return response.writeProblem(req, entry_out, trace_id, &.{}, &.{}, &small);
                };
                response.writeProblem(req, entry_out, trace_id, problem.validation.slice(), &.{}, buf);
            }
        }

        fn logRequest(self: *State, start: std.Io.Clock.Timestamp, trace: middleware_mod.TraceStorage, method: std.http.Method, template: []const u8, status: std.http.Status, err: ?response.Error) void {
            if (@backingInt(status) < 400) {
                inline for (quiet_routes) |route| if (std.mem.eql(u8, route, template)) return;
            }
            const logger = if (trace.set) self.logger.withTrace(.{ .bytes = trace.bytes, .set = true }) else self.logger;
            const fields = .{
                .method = method,
                .route = log.Safe{ .text = template },
                .status = @backingInt(status),
                .elapsed_ms = start.durationTo(std.Io.Clock.Timestamp.now(self.io, .awake)).raw.toMilliseconds(),
                .error_name = if (err) |e| log.Safe{ .text = @errorName(e) } else null,
            };
            const event = "http.request.completed";
            switch (status.class()) {
                .server_error => logger.err(event, fields),
                .client_error => logger.warn(event, fields),
                else => if (method.safe()) logger.debug(event, fields) else logger.info(event, fields),
            }
        }

        /// 链尾的运行时数据。中间件链只传 `*Context` 下来，
        /// 因此 handler 需要的 entry/req 等由这个结构承载。
        ///
        /// 并发：`leaf` 是 `invokeEntry` 帧上的局部变量，
        /// `Chain.run` 在返回前不会释放它，因此跨请求不会共享。
        const Leaf = struct {
            state: *State,
            entry: *const Entry,
            req: *std.http.Server.Request,
            parts: *const extract.Parts,
            params: []const Param,
            template: []const u8,
            arena: std.mem.Allocator,
            trace: *middleware_mod.TraceStorage,
            problem: *Problem,

            /// 中间件链尾。无法从 `*Context` 反查 `leaf`，
            /// 因此由 `runChain` 通过 `Context.user_data` 传递。
            pub fn run(ctx: *middleware_mod.Context) middleware_mod.Error!void {
                const self: *Leaf = @ptrCast(@alignCast(ctx.user_data orelse
                    return error.Internal));
                return callHandler(
                    self.state,
                    self.entry,
                    self.req,
                    self.parts,
                    self.params,
                    self.template,
                    self.arena,
                    self.trace,
                    self.problem,
                );
            }
        };

        /// 把 `leaf` 挂到 `Context.user_data` 后跑链，退出时还原。
        fn runChain(leaf: *Leaf, ctx: *middleware_mod.Context) middleware_mod.Error!void {
            const prev = ctx.user_data;
            ctx.user_data = leaf;
            const chain = middleware_mod.Chain(middleware, Leaf);
            const result = chain.run(ctx);
            ctx.user_data = prev;
            return result;
        }

        /// 链尾：调用 handler 并把返回值写入响应。
        fn callHandler(
            self: *State,
            entry: *const Entry,
            req: *std.http.Server.Request,
            parts: *const extract.Parts,
            params: []const Param,
            template: []const u8,
            arena: std.mem.Allocator,
            trace: *middleware_mod.TraceStorage,
            problem: *Problem,
        ) response.Error!void {
            var outcome: router.declaration.CallOutcome = .{};
            entry.caller(&self.container, entry, req, params, template, parts, &outcome);

            if (outcome.err) |err| {
                problem.entry = outcome.entry;
                return err;
            }

            var writer = response.Writer.init(arena);
            defer writer.deinit();

            outcome.writeTo(&writer) catch return error.Internal;

            var headers: [12]std.http.Header = undefined;
            var n: usize = 0;
            if (writer.content_type) |ct| {
                headers[n] = .{ .name = "content-type", .value = ct };
                n += 1;
            }
            if (writer.location) |location| {
                if (std.mem.indexOfAny(u8, location, "\r\n") != null) return error.Internal;
                headers[n] = .{ .name = "location", .value = location };
                n += 1;
            }
            if (writer.cache_control) |cache_control| {
                if (std.mem.indexOfAny(u8, cache_control, "\r\n") != null) return error.Internal;
                headers[n] = .{ .name = "cache-control", .value = cache_control };
                n += 1;
            }
            if (trace.set) {
                headers[n] = .{ .name = "x-trace-id", .value = trace.hex[0..32] };
                n += 1;
            }
            if (writer.extra_headers.len > 8) return error.Internal;
            for (writer.extra_headers) |header| {
                if (header.name.len == 0 or std.mem.indexOfAny(u8, header.value, "\r\n\x00") != null) return error.Internal;
                for (header.name) |byte| {
                    if (!std.ascii.isAlphanumeric(byte) and std.mem.indexOfScalar(u8, "!#$%&'*+-.^_`|~", byte) == null) return error.Internal;
                }
                for ([_][]const u8{ "content-length", "transfer-encoding", "connection", "upgrade", "trailer", "keep-alive", "content-type", "location", "cache-control", "x-trace-id" }) |reserved| {
                    if (std.ascii.eqlIgnoreCase(header.name, reserved)) return error.Internal;
                }
                headers[n] = header;
                n += 1;
            }

            problem.status = writer.status orelse .ok;
            req.respond(writer.bytes(), .{
                .status = problem.status,
                .keep_alive = req.head.keep_alive,
                .extra_headers = headers[0..n],
            }) catch {};
        }
    };
}
