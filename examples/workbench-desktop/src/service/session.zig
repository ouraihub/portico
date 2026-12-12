const std = @import("std");
const portico = @import("portico");
const db_mod = @import("../dao/db.zig");
const Allocator = std.mem.Allocator;
const Sha256 = std.crypto.hash.sha2.Sha256;
const argon = std.crypto.pwhash.argon2;
const eq = std.mem.eql;

pub const Config = struct {
    utc_offset_minutes: i16 = 480,
    local_origin: []const u8,
    lan_origin: []const u8 = "",
    browser_registration: bool = false,
    admin_email: ?[]const u8 = null,
};
pub const User = struct { id: []const u8, email: []const u8, name: []const u8 };
pub const Login = struct { user: User, cookie: []const u8 };
pub const ManagedUser = struct { id: []const u8, email: []const u8, name: []const u8, disabled: bool, administrator: bool, protected: bool };
pub const Role = enum { member, administrator };
const AccountState = struct { email: []const u8, password_hash: []const u8, disabled: i64 };
const state_sql = "SELECT users.email,users.password_hash,CASE WHEN disabled_users.user_id IS NULL THEN 0 ELSE 1 END AS disabled FROM users LEFT JOIN disabled_users ON disabled_users.user_id=users.id WHERE users.id=?";
const account_cookie = "workbench_session";
const day_seconds = 86400;

pub const Session = struct {
    db: *db_mod.Db,
    config: Config,
    tunnel: ?*@import("../tunnel.zig").Tunnel = null,
    logs: ?*@import("../log_panel.zig").Viewer = null,
    desktop_proof: [32]u8 = @splat(0),
    password_gate: std.Io.Mutex = .init,
    window: i64 = 0,
    attempts: usize = 0,
    dummy_hash: [128]u8 = undefined,
    dummy_len: usize = 0,

    pub fn init(db: *db_mod.Db, config: Config) !Session {
        var self: Session = .{ .db = db, .config = config };
        if (config.admin_email) |email| {
            var arena = std.heap.ArenaAllocator.init(std.heap.page_allocator);
            defer arena.deinit();
            if (try db.source.queryOne(struct { id: []const u8 }, "SELECT users.id FROM users LEFT JOIN disabled_users ON disabled_users.user_id=users.id WHERE users.email=? AND disabled_users.user_id IS NULL", .{email}, arena.allocator()) == null)
                return error.AdminAccountUnavailable;
        }
        self.dummy_len = (try self.hashPassword(std.heap.page_allocator, "not a valid account password", &self.dummy_hash)).len;
        return self;
    }

    pub fn now(self: *const Session) i64 {
        return std.Io.Clock.real.now(self.db.io).toSeconds();
    }

    pub fn today(self: *const Session, arena: Allocator) ![]const u8 {
        const seconds: std.time.epoch.EpochSeconds = .{ .secs = @intCast(@max(0, self.now() + @as(i64, self.config.utc_offset_minutes) * 60)) };
        const yd = seconds.getEpochDay().calculateYearDay();
        const md = yd.calculateMonthDay();
        return std.fmt.allocPrint(arena, "{d:0>4}-{d:0>2}-{d:0>2}", .{ yd.year, md.month.numeric(), @as(u6, md.day_index) + 1 });
    }

    pub fn utcTimestamp(self: *const Session, arena: Allocator) ![]const u8 {
        const seconds: std.time.epoch.EpochSeconds = .{ .secs = @intCast(@max(0, self.now())) };
        const yd = seconds.getEpochDay().calculateYearDay();
        const md = yd.calculateMonthDay();
        const time = seconds.getDaySeconds();
        return std.fmt.allocPrint(arena, "{d:0>4}-{d:0>2}-{d:0>2}T{d:0>2}:{d:0>2}:{d:0>2}Z", .{ yd.year, md.month.numeric(), @as(u6, md.day_index) + 1, time.getHoursIntoDay(), time.getMinutesIntoHour(), time.getSecondsIntoMinute() });
    }

    pub fn id(self: *const Session, arena: Allocator) ![]const u8 {
        var bytes: [16]u8 = undefined;
        try self.db.io.randomSecure(&bytes);
        const hex = std.fmt.bytesToHex(bytes, .lower);
        return arena.dupe(u8, &hex);
    }

    pub fn isLan(self: *const Session, host: ?[]const u8) bool {
        // The request guard already validated the Host against the active entrances.
        // Keep treating admitted external requests as HTTPS even if publication stops mid-request.
        const actual = host orelse return false;
        const local_host = std.mem.cutPrefix(u8, self.config.local_origin, "http://") orelse return false;
        return !eq(u8, actual, local_host);
    }

    pub fn checkOrigin(self: *const Session, origin: ?[]const u8, host: ?[]const u8) portico.Error!void {
        const value = origin orelse return error.Forbidden;
        if (self.isLan(host)) {
            const prefix = "https://";
            if (!std.mem.startsWith(u8, value, prefix) or !eq(u8, host.?, value[prefix.len..])) return error.Forbidden;
        } else if (!eq(u8, value, self.config.local_origin)) return error.Forbidden;
    }

    pub fn require(self: *Session, cookie: ?[]const u8, arena: Allocator) portico.Error![]const u8 {
        const hash = tokenDigest(cookie) orelse return error.Unauthorized;
        const row = self.db.source.queryOne(struct { user_id: []const u8 }, "SELECT sessions.user_id FROM sessions LEFT JOIN disabled_users ON disabled_users.user_id=sessions.user_id WHERE token_hash=? AND expires_at>? AND disabled_users.user_id IS NULL", .{ @as([]const u8, &hash), self.now() }, arena) catch |err| return dbError(err);
        return if (row) |result| result.user_id else error.Unauthorized;
    }

    pub fn writeUser(self: *Session, cookie: ?[]const u8, origin: ?[]const u8, host: ?[]const u8, arena: Allocator) portico.Error![]const u8 {
        try self.checkOrigin(origin, host);
        return self.require(cookie, arena);
    }

    pub fn user(self: *Session, arena: Allocator, user_id: []const u8) !User {
        return (try self.db.source.queryOne(User, "SELECT id,email,name FROM users WHERE id=?", .{user_id}, arena)) orelse error.Unauthorized;
    }

    fn reservePassword(self: *Session) !void {
        if (!self.password_gate.tryLock()) return error.TooManyRequests;
        errdefer self.password_gate.unlock(self.db.io);
        const minute = @divFloor(self.now(), 60);
        if (minute != self.window) {
            self.window = minute;
            self.attempts = 0;
        }
        if (self.attempts >= 30) return error.TooManyRequests;
        self.attempts += 1;
    }

    fn hashPassword(self: *Session, allocator: Allocator, password: []const u8, out: []u8) ![]const u8 {
        return argon.strHash(password, .{ .allocator = allocator, .params = .{ .t = 2, .m = 19456, .p = 1 } }, out, self.db.io);
    }

    pub fn canManage(self: *Session, arena: Allocator, cookie: ?[]const u8) portico.Error!bool {
        const user_id = self.require(cookie, arena) catch |err| switch (err) {
            error.Unauthorized => return false,
            else => return err,
        };
        const account = self.user(arena, user_id) catch |err| return dbError(err);
        if (eq(u8, account.email, self.config.admin_email orelse "")) return true;
        return (self.db.source.queryOne(struct { user_id: []const u8 }, "SELECT user_id FROM administrator_users WHERE user_id=?", .{user_id}, arena) catch |err| return dbError(err)) != null;
    }

    pub const DesktopProof = portico.Header("x-workbench-desktop-proof");
    pub const Cookie = portico.Header("cookie");

    pub fn requireDesktopAdmin(self: *Session, arena: Allocator, proof: DesktopProof, cookie: Cookie) portico.Error!void {
        const encoded = proof.value orelse return error.Forbidden;
        var token: [32]u8 = undefined;
        if (encoded.len != token.len * 2) return error.Forbidden;
        _ = std.fmt.hexToBytes(&token, encoded) catch return error.Forbidden;
        if (!std.crypto.timing_safe.eql([32]u8, self.desktop_proof, token) or !try self.canManage(arena, cookie.value)) return error.Forbidden;
    }

    pub fn listManagedUsers(self: *Session, arena: Allocator, offset: i64) !struct { accounts: []ManagedUser, hasMore: bool, total: i64 } {
        if (offset < 0) return error.BadRequest;
        const Row = struct { id: []const u8, email: []const u8, name: []const u8, disabled: i64, administrator: i64, total: i64 };
        const rows = try self.db.source.query(Row, "SELECT users.id,users.email,users.name,CASE WHEN disabled_users.user_id IS NULL THEN 0 ELSE 1 END AS disabled," ++
            "CASE WHEN administrator_users.user_id IS NULL THEN 0 ELSE 1 END AS administrator,COUNT(*) OVER () AS total " ++
            "FROM users LEFT JOIN disabled_users ON disabled_users.user_id=users.id " ++
            "LEFT JOIN administrator_users ON administrator_users.user_id=users.id ORDER BY users.email LIMIT 11 OFFSET ?", .{offset}, arena);
        const total = if (rows.len != 0) rows[0].total else (try self.db.source.queryOne(struct { n: i64 }, "SELECT COUNT(*) AS n FROM users", .{}, arena)).?.n;
        const accounts = try arena.alloc(ManagedUser, @min(rows.len, 10));
        for (accounts, rows[0..accounts.len]) |*account, row| account.* = .{
            .id = row.id,
            .email = row.email,
            .name = row.name,
            .disabled = row.disabled != 0,
            .administrator = row.administrator != 0 or eq(u8, row.email, self.config.admin_email orelse ""),
            .protected = eq(u8, row.email, self.config.admin_email orelse ""),
        };
        return .{ .accounts = accounts, .hasMore = rows.len > accounts.len, .total = total };
    }

    pub fn changeManagedUser(self: *Session, arena: Allocator, user_id: []const u8, change: union(enum) { disable, enable, reset: []const u8 }) !void {
        var buffer: [128]u8 = undefined;
        const hash = if (change == .reset) try self.newPasswordHash(change.reset, &buffer) else "";
        var tx = try self.db.source.begin();
        defer tx.deinit();
        try lockUser(&tx, user_id);
        const account = (try tx.queryOne(AccountState, state_sql, .{user_id}, arena)) orelse return error.NotFound;
        if (eq(u8, account.email, self.config.admin_email orelse "")) return error.Forbidden;
        switch (change) {
            .disable => if (account.disabled == 0) {
                _ = try tx.exec("INSERT INTO disabled_users(user_id) VALUES(?)", .{user_id});
            },
            .enable => {
                _ = try tx.exec("DELETE FROM disabled_users WHERE user_id=?", .{user_id});
            },
            .reset => {
                _ = try tx.exec("UPDATE users SET password_hash=? WHERE id=?", .{ hash, user_id });
            },
        }
        if (change != .enable) _ = try tx.exec("DELETE FROM sessions WHERE user_id=?", .{user_id});
        try tx.commit();
    }

    fn lockUser(tx: db_mod.Conn, user_id: []const u8) !void {
        // Serialize login/session issuance with status and password changes on both engines.
        _ = try tx.exec("UPDATE users SET id=id WHERE id=?", .{user_id});
    }

    fn newPasswordHash(self: *Session, password: []const u8, buffer: []u8) ![]const u8 {
        if (password.len < 8 or password.len > 256) return error.BadRequest;
        try self.reservePassword();
        defer self.password_gate.unlock(self.db.io);
        return self.hashPassword(std.heap.page_allocator, password, buffer);
    }

    fn verifyPassword(self: *Session, hash: []const u8, password: []const u8) !void {
        if (password.len == 0 or password.len > 256) return error.Unauthorized;
        try self.reservePassword();
        defer self.password_gate.unlock(self.db.io);
        argon.strVerify(hash, password, .{ .allocator = std.heap.page_allocator }, self.db.io) catch |err| switch (err) {
            error.PasswordVerificationFailed => return error.Unauthorized,
            else => return err,
        };
    }

    pub fn register(self: *Session, arena: Allocator, email: []const u8, display_name: []const u8, password: []const u8) !User {
        return self.createAccount(arena, email, display_name, password, .member, true);
    }

    pub fn createAccount(self: *Session, arena: Allocator, email: []const u8, display_name: []const u8, password: []const u8, role: Role, enabled: bool) !User {
        const address = try normalizeEmail(arena, email);
        const name = std.mem.trim(u8, display_name, " \t\r\n");
        if (!validUsername(name)) return error.BadRequest;
        var buffer: [128]u8 = undefined;
        const hash = try self.newPasswordHash(password, &buffer);
        const account: User = .{ .id = try self.id(arena), .email = address, .name = name };
        var tx = try self.db.source.begin();
        defer tx.deinit();
        _ = try tx.exec("INSERT INTO users(id,email,name,password_hash) VALUES(?,?,?,?)", .{ account.id, account.email, account.name, hash });
        _ = try tx.exec("INSERT INTO settings(user_id) VALUES(?)", .{account.id});
        if (role == .administrator) _ = try tx.exec("INSERT INTO administrator_users(user_id) VALUES(?)", .{account.id});
        if (!enabled) _ = try tx.exec("INSERT INTO disabled_users(user_id) VALUES(?)", .{account.id});
        try tx.commit();
        return account;
    }

    pub fn login(self: *Session, arena: Allocator, identifier: []const u8, password: []const u8, remember: bool, old_cookie: ?[]const u8, secure: bool) !Login {
        if (password.len == 0 or password.len > 256) return error.Unauthorized;
        const value = std.mem.trim(u8, identifier, " \t\r\n");
        const by_email = std.mem.indexOfScalar(u8, value, '@') != null;
        const key = if (by_email) normalizeEmail(arena, value) catch |err| switch (err) {
            error.BadRequest => return error.Unauthorized,
            else => return err,
        } else if (validUsername(value)) value else return error.Unauthorized;
        const Row = struct { id: []const u8, email: []const u8, name: []const u8, password_hash: []const u8 };
        const record = try self.db.source.queryOne(Row, if (by_email)
            "SELECT id,email,name,password_hash FROM users WHERE email=?"
        else
            "SELECT id,email,name,password_hash FROM users WHERE name=?", .{key}, arena);
        try self.verifyPassword(if (record) |r| r.password_hash else self.dummy_hash[0..self.dummy_len], password);
        const row = record orelse return error.Unauthorized;
        const account: User = .{ .id = row.id, .email = row.email, .name = row.name };
        var tx = try self.db.source.begin();
        defer tx.deinit();
        try lockUser(&tx, account.id);
        const current = (try tx.queryOne(AccountState, state_sql, .{account.id}, arena)) orelse return error.Unauthorized;
        if (current.disabled != 0 or !eq(u8, current.password_hash, row.password_hash)) return error.Unauthorized;
        const cookie = try self.issue(&tx, arena, account.id, remember, old_cookie, secure);
        try tx.commit();
        return .{ .user = account, .cookie = cookie };
    }

    fn issue(self: *Session, conn: db_mod.Conn, arena: Allocator, user_id: []const u8, remember: bool, old_cookie: ?[]const u8, secure: bool) ![]const u8 {
        var bytes: [32]u8 = undefined;
        try self.db.io.randomSecure(&bytes);
        defer std.crypto.secureZero(u8, &bytes);
        const token = std.fmt.bytesToHex(bytes, .lower);
        const digest = hashText(&token);
        const ttl: i64 = if (remember) 7 * day_seconds else day_seconds;
        const at = self.now();
        try remove(conn, old_cookie);
        _ = try conn.exec("DELETE FROM sessions WHERE expires_at<=?", .{at});
        _ = try conn.exec("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)", .{ @as([]const u8, &digest), user_id, at + ttl });
        return cookieValue(arena, &token, if (remember) ttl else null, secure);
    }

    pub fn logout(self: *Session, arena: Allocator, cookie: ?[]const u8, secure: bool) ![]const u8 {
        const expired = try cookieValue(arena, "", 0, secure);
        try remove(&self.db.source, cookie);
        return expired;
    }
};

fn cookieValue(arena: Allocator, token: []const u8, max_age: ?i64, secure: bool) ![]const u8 {
    const age = if (max_age) |value| try std.fmt.allocPrint(arena, "; Max-Age={d}", .{value}) else "";
    return std.fmt.allocPrint(arena, account_cookie ++ "={s}; Path=/; HttpOnly; SameSite=Lax{s}{s}", .{ token, age, if (secure) "; Secure" else "" });
}

fn remove(conn: anytype, cookie: ?[]const u8) !void {
    const hash = tokenDigest(cookie) orelse return;
    _ = try conn.exec("DELETE FROM sessions WHERE token_hash=?", .{@as([]const u8, &hash)});
}

pub fn hashText(text: []const u8) [64]u8 {
    var hash: [32]u8 = undefined;
    Sha256.hash(text, &hash, .{});
    return std.fmt.bytesToHex(hash, .lower);
}

fn tokenDigest(cookie: ?[]const u8) ?[64]u8 {
    var entries = std.mem.splitScalar(u8, cookie orelse return null, ';');
    while (entries.next()) |entry| {
        const pair = std.mem.trim(u8, entry, " \t");
        if (!std.mem.startsWith(u8, pair, account_cookie ++ "=")) continue;
        const value = pair[account_cookie.len + 1 ..];
        if (value.len != 64) return null;
        for (value) |byte| if (!std.ascii.isHex(byte)) return null;
        return hashText(value);
    }
    return null;
}

fn validUsername(name: []const u8) bool {
    return name.len != 0 and name.len <= 160 and std.unicode.utf8ValidateSlice(name) and
        std.mem.indexOfAny(u8, name, "@\x00\r\n") == null;
}

pub fn normalizeEmail(arena: Allocator, raw: []const u8) ![]const u8 {
    const email = std.mem.trim(u8, raw, " \t\r\n");
    if (email.len > 254) return error.BadRequest;
    const at = std.mem.indexOfScalar(u8, email, '@') orelse return error.BadRequest;
    if (at == 0 or at > 64 or at == email.len - 1) return error.BadRequest;
    for (email[0..at]) |c| if (!std.ascii.isAlphanumeric(c) and std.mem.indexOfScalar(u8, ".!#$%&'*+-/=?^_`{|}~", c) == null) return error.BadRequest;
    var labels = std.mem.splitScalar(u8, email[at + 1 ..], '.');
    while (labels.next()) |label| {
        if (label.len == 0 or label.len > 63 or label[0] == '-' or label[label.len - 1] == '-') return error.BadRequest;
        for (label) |c| if (!std.ascii.isAlphanumeric(c) and c != '-') return error.BadRequest;
    }
    return std.ascii.allocLowerString(arena, email);
}

fn dbError(err: anyerror) portico.Error {
    return switch (err) {
        error.OutOfMemory => error.OutOfMemory,
        error.Busy, error.ConnectionError, error.PoolExhausted => error.ServiceUnavailable,
        else => error.Internal,
    };
}
