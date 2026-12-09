const std = @import("std");
const portico = @import("portico");
const db_mod = @import("../dao/db.zig");
const Allocator = std.mem.Allocator;
const Sha256 = std.crypto.hash.sha2.Sha256;
const argon = std.crypto.pwhash.argon2;
const eq = std.mem.eql;

pub const Config = struct {
    utc_offset_minutes: i16 = 480,
    secure_cookie: bool = false,
    origin: []const u8 = "",
};
pub const User = struct { id: []const u8, email: []const u8, name: []const u8 };
pub const Login = struct { user: User, cookie: []const u8 };
const account_cookie = "workbench_session";
const day_seconds = 86400;

pub const Session = struct {
    db: *db_mod.Db,
    config: Config,
    password_gate: std.Io.Mutex = .init,
    window: i64 = 0,
    attempts: usize = 0,
    dummy_hash: [128]u8 = undefined,
    dummy_len: usize = 0,

    pub fn init(db: *db_mod.Db, config: Config) !Session {
        var self: Session = .{ .db = db, .config = config };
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

    pub fn checkOrigin(self: *const Session, origin: ?[]const u8, host: ?[]const u8) portico.Error!void {
        const value = origin orelse return error.Forbidden;
        if (self.config.origin.len != 0) {
            if (!eq(u8, value, self.config.origin)) return error.Forbidden;
            return;
        }
        const scheme: []const u8 = if (self.config.secure_cookie) "https://" else "http://";
        if (!std.mem.startsWith(u8, value, scheme) or !eq(u8, value[scheme.len..], host orelse return error.Forbidden)) return error.Forbidden;
    }

    pub fn require(self: *Session, cookie: ?[]const u8, arena: Allocator) portico.Error![]const u8 {
        const hash = tokenDigest(cookie) orelse return error.Unauthorized;
        const conn = self.db.lock();
        defer self.db.unlock();
        var stmt = conn.prepare("SELECT user_id FROM sessions WHERE token_hash=?1 AND expires_at>?2") catch |err| return dbError(err);
        defer stmt.deinit();
        stmt.bind(1, &hash) catch |err| return dbError(err);
        stmt.bind(2, self.now()) catch |err| return dbError(err);
        if (!(stmt.step() catch |err| return dbError(err))) return error.Unauthorized;
        return arena.dupe(u8, stmt.text(0).?);
    }

    pub fn writeUser(self: *Session, cookie: ?[]const u8, origin: ?[]const u8, host: ?[]const u8, arena: Allocator) portico.Error![]const u8 {
        try self.checkOrigin(origin, host);
        return self.require(cookie, arena);
    }

    pub fn user(self: *Session, arena: Allocator, user_id: []const u8) !User {
        const conn = self.db.lock();
        defer self.db.unlock();
        var stmt = try conn.prepare("SELECT email,name FROM users WHERE id=?1");
        defer stmt.deinit();
        try stmt.bind(1, user_id);
        if (!try stmt.step()) return error.Unauthorized;
        return .{ .id = user_id, .email = try arena.dupe(u8, stmt.text(0).?), .name = try arena.dupe(u8, stmt.text(1).?) };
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

    pub fn register(self: *Session, arena: Allocator, email: []const u8, display_name: []const u8, password: []const u8, old_cookie: ?[]const u8) !Login {
        const address = try normalizeEmail(arena, email);
        const name = std.mem.trim(u8, display_name, " \t\r\n");
        if (!validUsername(name) or password.len < 8 or password.len > 256) return error.BadRequest;
        try self.reservePassword();
        var buffer: [128]u8 = undefined;
        const hash = blk: {
            defer self.password_gate.unlock(self.db.io);
            break :blk try self.hashPassword(std.heap.page_allocator, password, &buffer);
        };
        const account: User = .{ .id = try self.id(arena), .email = address, .name = name };
        const conn = self.db.lock();
        defer self.db.unlock();
        try conn.exec("BEGIN IMMEDIATE");
        errdefer conn.exec("ROLLBACK") catch {};
        {
            var stmt = try conn.prepare("SELECT 1 FROM users WHERE name=?1 LIMIT 1");
            defer stmt.deinit();
            try stmt.bind(1, name);
            if (try stmt.step()) return error.Conflict;
        }
        {
            var stmt = try conn.prepare("INSERT INTO users(id,email,name,password_hash) VALUES(?1,?2,?3,?4)");
            defer stmt.deinit();
            try stmt.bind(1, account.id);
            try stmt.bind(2, account.email);
            try stmt.bind(3, account.name);
            try stmt.bind(4, hash);
            _ = try stmt.step();
        }
        const cookie = try self.issue(conn, arena, account.id, false, old_cookie);
        try conn.exec("COMMIT");
        return .{ .user = account, .cookie = cookie };
    }

    pub fn login(self: *Session, arena: Allocator, identifier: []const u8, password: []const u8, remember: bool, old_cookie: ?[]const u8) !Login {
        if (password.len == 0 or password.len > 256) return error.Unauthorized;
        const value = std.mem.trim(u8, identifier, " \t\r\n");
        const by_email = std.mem.indexOfScalar(u8, value, '@') != null;
        const key = if (by_email) normalizeEmail(arena, value) catch |err| switch (err) {
            error.BadRequest => return error.Unauthorized,
            else => return err,
        } else if (validUsername(value)) value else return error.Unauthorized;
        const record = blk: {
            const conn = self.db.lock();
            defer self.db.unlock();
            var stmt = try conn.prepare(if (by_email)
                "SELECT id,email,name,password_hash FROM users WHERE email=?1"
            else
                "SELECT id,email,name,password_hash FROM users WHERE name=?1 LIMIT 2");
            defer stmt.deinit();
            try stmt.bind(1, key);
            if (!try stmt.step()) break :blk null;
            const account: User = .{
                .id = try arena.dupe(u8, stmt.text(0).?),
                .email = if (by_email) key else try arena.dupe(u8, stmt.text(1).?),
                .name = try arena.dupe(u8, stmt.text(2).?),
            };
            const hash = try arena.dupe(u8, stmt.text(3).?);
            if (!by_email and try stmt.step()) break :blk null;
            break :blk .{ .account = account, .hash = hash };
        };
        try self.reservePassword();
        {
            defer self.password_gate.unlock(self.db.io);
            argon.strVerify(if (record) |r| r.hash else self.dummy_hash[0..self.dummy_len], password, .{ .allocator = std.heap.page_allocator }, self.db.io) catch |err| switch (err) {
                error.PasswordVerificationFailed => return error.Unauthorized,
                else => return err,
            };
        }
        const account = (record orelse return error.Unauthorized).account;
        const conn = self.db.lock();
        defer self.db.unlock();
        try conn.exec("BEGIN IMMEDIATE");
        errdefer conn.exec("ROLLBACK") catch {};
        const cookie = try self.issue(conn, arena, account.id, remember, old_cookie);
        try conn.exec("COMMIT");
        return .{ .user = account, .cookie = cookie };
    }

    fn issue(self: *Session, conn: db_mod.Conn, arena: Allocator, user_id: []const u8, remember: bool, old_cookie: ?[]const u8) ![]const u8 {
        var bytes: [32]u8 = undefined;
        try self.db.io.randomSecure(&bytes);
        const token = std.fmt.bytesToHex(bytes, .lower);
        const digest = hashText(&token);
        const ttl: i64 = if (remember) 7 * day_seconds else day_seconds;
        const at = self.now();
        try remove(conn, old_cookie);
        {
            var stmt = try conn.prepare("DELETE FROM sessions WHERE expires_at<=?1");
            defer stmt.deinit();
            try stmt.bind(1, at);
            _ = try stmt.step();
        }
        var stmt = try conn.prepare("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?1,?2,?3)");
        defer stmt.deinit();
        try stmt.bind(1, &digest);
        try stmt.bind(2, user_id);
        try stmt.bind(3, at + ttl);
        _ = try stmt.step();
        return self.cookieValue(arena, &token, if (remember) ttl else null);
    }

    pub fn logout(self: *Session, arena: Allocator, cookie: ?[]const u8) ![]const u8 {
        const expired = try self.cookieValue(arena, "", 0);
        const conn = self.db.lock();
        defer self.db.unlock();
        try remove(conn, cookie);
        return expired;
    }

    fn cookieValue(self: *const Session, arena: Allocator, token: []const u8, max_age: ?i64) ![]const u8 {
        const age = if (max_age) |value| try std.fmt.allocPrint(arena, "; Max-Age={d}", .{value}) else "";
        return std.fmt.allocPrint(arena, account_cookie ++ "={s}; Path=/; HttpOnly; SameSite=Lax{s}{s}", .{ token, age, if (self.config.secure_cookie) "; Secure" else "" });
    }
};

fn remove(conn: db_mod.Conn, cookie: ?[]const u8) !void {
    const hash = tokenDigest(cookie) orelse return;
    var stmt = try conn.prepare("DELETE FROM sessions WHERE token_hash=?1");
    defer stmt.deinit();
    try stmt.bind(1, &hash);
    _ = try stmt.step();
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

fn normalizeEmail(arena: Allocator, raw: []const u8) ![]const u8 {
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
        error.Busy => error.ServiceUnavailable,
        else => error.Internal,
    };
}
