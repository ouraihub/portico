//! 编译期选项。全部是常量，由组合根传入，运行期只读。

pub const Options = struct {
    /// 监听地址。只接受字面量 IP，不做 DNS 解析。
    host: []const u8 = "127.0.0.1",

    /// 监听端口。0 表示由系统分配，便于测试。
    port: u16 = 8080,

    /// 每条连接的读/写缓冲大小。必须容纳完整请求头：
    /// `std.http.Server` 的 `max_head_len` 直接取读缓冲长度。
    buffer_bytes: usize = 16 * 1024,

    /// 单连接最多处理的请求数（keep-alive）。
    max_requests_per_connection: u16 = 100,

    /// 优雅关闭时等待在途连接的最长时间。
    drain_timeout_ms: u32 = 30 * 1000,

    /// 关闭轮询间隔。
    shutdown_poll_ms: u32 = 50,

    /// 请求体上限（字节）。超限的请求在读体前返回 413。
    body_limit: usize = 2 * 1024 * 1024,
};
