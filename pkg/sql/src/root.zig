//! Portico SQL: parameterized queries and transactions.
//!
//! `DataSource` selects SQLite or MySQL at runtime. Fixed-backend consumers
//! can use `Db` and `Mapper` directly. Raw SQL is not translated.

const std = @import("std");

pub const DataSource = @import("data_source.zig").DataSource;
pub const PageQuery = @import("core").PageQuery;
pub const PageResult = @import("core").PageResult;

/// An explicit binary SQL value. Input borrows bytes through the call;
/// a query returns bytes owned by the caller's arena. Null uses `?Blob`.
pub const Blob = struct { bytes: []const u8 };

/// 统一的数据库错误类型。各后端内部错误均映射到此错误集。
pub const SqlError = error{
    /// 连接池资源耗尽
    PoolExhausted,
    /// SQL 执行/解析失败
    ServerError,
    /// 连接建立失败
    ConnectionError,
    /// 内存不足
    OutOfMemory,
    /// 违反唯一/外键等约束
    Constraint,
    /// 数据库忙（锁等待超时）
    Busy,
    /// 配置参数无效
    InvalidConfiguration,
};

pub const Backend = enum { mysql, sqlite, mssql };

/// 根据后端返回数据库类型。
pub fn Db(comptime backend: Backend) type {
    return switch (backend) {
        .mysql => @import("mysql.zig").MySqlDb,
        .sqlite => @import("sqlite.zig").SqliteDb,
        .mssql => @import("mssql.zig").MsSqlDb,
    };
}

/// 写操作结果。
pub const ExecResult = struct {
    affected_rows: u64,
    last_insert_id: u64,
};

/// 实体绑定的 Mapper。编译期自动生成单表 CRUD SQL。
///
/// 实体须声明 `pub const table` 表名。主键列名默认 `"id"`，
/// 可通过 `pub const primary_key` 覆盖。主键在 INSERT 时跳过（自增）。
///
///     const User = struct {
///         id: u64,
///         name: []const u8,
///         email: []const u8,
///         pub const table = "users";
///     };
///     pub const UserMapper = sql.Mapper(User, .mysql);
pub fn Mapper(comptime Entity: type, comptime backend: Backend) type {
    const DbType = Db(backend);

    if (!@hasDecl(Entity, "table"))
        @compileError(@typeName(Entity) ++ " 缺少 pub const table");

    const em = entityMeta(Entity, backend);

    return struct {
        db: *DbType,

        /// 实体编译期元数据。内含 InsertTuple、UpdateTuple、PkType 等类型。
        pub const Meta = em;
        const Self = @This();

        pub fn init(db: *DbType) Self {
            return .{ .db = db };
        }

        /// SELECT ... WHERE pk = ?
        pub fn findById(
            self: Self,
            id: em.PkType,
            arena: std.mem.Allocator,
        ) DbType.Error!?Entity {
            return self.db.queryOne(Entity, em.find_by_id, .{id}, arena);
        }

        /// SELECT * FROM table
        pub fn findAll(
            self: Self,
            arena: std.mem.Allocator,
        ) DbType.Error![]Entity {
            return self.db.query(Entity, em.select_all, .{}, arena);
        }

        /// 分页查询（默认按主键排序，确保分页结果确定性）。
        pub fn findPage(
            self: Self,
            pq: @import("core").PageQuery,
            arena: std.mem.Allocator,
        ) DbType.Error!@import("core").PageResult(Entity) {
            return self.db.page(Entity, em.select_all ++ " ORDER BY " ++ em.primary_key_name, .{}, pq, arena);
        }

        /// INSERT（跳过主键，自增）。返回 last_insert_id。
        pub fn insert(self: Self, values: em.InsertTuple) DbType.Error!u64 {
            const result = try self.db.exec(em.insert_stmt, values);
            return result.last_insert_id;
        }

        /// UPDATE ... SET ... WHERE pk = ?
        pub fn updateById(
            self: Self,
            id: em.PkType,
            values: em.InsertTuple,
        ) DbType.Error!u64 {
            const result = try self.db.exec(em.update_stmt, em.appendPk(values, id));
            return result.affected_rows;
        }

        /// DELETE ... WHERE pk = ?
        pub fn deleteById(self: Self, id: em.PkType) DbType.Error!bool {
            const result = try self.db.exec(em.delete_stmt, .{id});
            return result.affected_rows > 0;
        }

        /// SELECT COUNT(*) FROM table
        pub fn count(self: Self) DbType.Error!u64 {
            var arena = std.heap.ArenaAllocator.init(self.db.allocator);
            defer arena.deinit();
            const CountRow = struct { cnt: i64 };
            const row = try self.db.queryOne(CountRow, em.count_all, .{}, arena.allocator());
            return if (row) |r| @intCast(@max(r.cnt, 0)) else 0;
        }

        /// 判断主键是否存在。
        pub fn existsById(self: Self, id: em.PkType) DbType.Error!bool {
            var arena = std.heap.ArenaAllocator.init(self.db.allocator);
            defer arena.deinit();
            const One = struct { @"1": i64 };
            const row = try self.db.queryOne(One, em.exists_by_id, .{id}, arena.allocator());
            return row != null;
        }

        /// 批量插入。逐条执行，在同一事务内。返回插入行数。
        pub fn batchInsert(self: Self, rows: []const em.InsertTuple) DbType.Error!u64 {
            var tx = try self.db.begin();
            errdefer tx.deinit();
            var inserted: u64 = 0;
            for (rows) |values| {
                _ = try tx.exec(em.insert_stmt, values);
                inserted += 1;
            }
            try tx.commit();
            tx.deinit();
            return inserted;
        }

        /// 自定义 WHERE 条件查询。传 WHERE 子句（不含 "WHERE"），参数自己绑。
        ///
        ///     mapper.findWhere("name = ? AND email LIKE ?", .{"Alice", "%@x.io"}, arena)
        pub fn findWhere(
            self: Self,
            where_clause: []const u8,
            params: anytype,
            arena: std.mem.Allocator,
        ) DbType.Error![]Entity {
            const full_sql = std.fmt.allocPrint(
                arena,
                "{s} WHERE {s}",
                .{ em.select_all, where_clause },
            ) catch return error.OutOfMemory;
            return self.db.query(Entity, full_sql, params, arena);
        }

        /// 带 WHERE 条件的分页查询。
        ///
        ///     mapper.findPageWhere("vip = ?", .{true}, pq, arena)
        pub fn findPageWhere(
            self: Self,
            where_clause: []const u8,
            params: anytype,
            pq: @import("core").PageQuery,
            arena: std.mem.Allocator,
        ) DbType.Error!@import("core").PageResult(Entity) {
            const full_sql = std.fmt.allocPrint(
                arena,
                "{s} WHERE {s}",
                .{ em.select_all, where_clause },
            ) catch return error.OutOfMemory;
            return self.db.page(Entity, full_sql, params, pq, arena);
        }
    };
}

// ── 编译期实体元数据 ────────────────────────────────────────────────

fn entityMeta(comptime Entity: type, comptime backend: Backend) type {
    const info = @typeInfo(Entity).@"struct";
    const all_names = info.field_names;
    const all_types = info.field_types;

    const tbl: []const u8 = Entity.table;
    const pk: []const u8 = if (@hasDecl(Entity, "primary_key"))
        Entity.primary_key
    else
        "id";

    // 主键字段索引和类型
    const pk_idx = comptime blk: {
        for (all_names, 0..) |n, i| {
            if (std.mem.eql(u8, n, pk)) break :blk i;
        }
        @compileError(@typeName(Entity) ++ " 没有字段 '" ++ pk ++ "'");
    };

    // 非主键字段类型元组
    const InsertTypes = comptime blk: {
        var types: []const type = &.{};
        for (all_names, all_types) |n, t| {
            if (std.mem.eql(u8, n, pk)) continue;
            types = types ++ .{t};
        }
        break :blk types;
    };
    const UpdateTypes = InsertTypes ++ .{all_types[pk_idx]};

    const cols = comptime joinNames(all_names, ", ");
    const non_pk_cols = comptime joinNamesSkip(all_names, pk, ", ");
    const non_pk_qs = comptime repeatSkip(all_names, pk, "?", ", ");
    const non_pk_sets = comptime setClause(all_names, pk);

    return struct {
        pub const primary_key_name: []const u8 = pk;
        pub const PkType = all_types[pk_idx];
        pub const InsertTuple = @Tuple(InsertTypes);
        pub const UpdateTuple = @Tuple(UpdateTypes);

        pub const select_all: []const u8 =
            "SELECT " ++ cols ++ " FROM " ++ tbl;
        pub const find_by_id: []const u8 =
            select_all ++ " WHERE " ++ pk ++ " = ?";
        pub const insert_stmt: []const u8 =
            "INSERT INTO " ++ tbl ++ " (" ++ non_pk_cols ++
            ") VALUES (" ++ non_pk_qs ++ ")";
        pub const update_stmt: []const u8 =
            "UPDATE " ++ tbl ++ " SET " ++ non_pk_sets ++
            " WHERE " ++ pk ++ " = ?";
        pub const delete_stmt: []const u8 =
            "DELETE FROM " ++ tbl ++ " WHERE " ++ pk ++ " = ?";
        pub const count_all: []const u8 =
            "SELECT COUNT(*) AS cnt FROM " ++ tbl;
        pub const exists_by_id: []const u8 = if (backend == .mssql)
            "SELECT TOP 1 1 FROM " ++ tbl ++ " WHERE " ++ pk ++ " = ?"
        else
            "SELECT 1 FROM " ++ tbl ++ " WHERE " ++ pk ++ " = ? LIMIT 1";

        /// 在 InsertTuple 末尾追加主键值，构成 UpdateTuple。
        pub fn appendPk(values: InsertTuple, id: PkType) UpdateTuple {
            var result: UpdateTuple = undefined;
            const n = @typeInfo(InsertTuple).@"struct".field_names.len;
            inline for (0..n) |i| {
                result[i] = values[i];
            }
            result[n] = id;
            return result;
        }
    };
}

// ── 编译期字符串辅助 ────────────────────────────────────────────────

fn joinNames(comptime names: []const []const u8, comptime sep: []const u8) []const u8 {
    comptime {
        var r: []const u8 = "";
        for (names, 0..) |n, i| {
            if (i > 0) r = r ++ sep;
            r = r ++ n;
        }
        return r;
    }
}

fn joinNamesSkip(
    comptime names: []const []const u8,
    comptime skip: []const u8,
    comptime sep: []const u8,
) []const u8 {
    comptime {
        var r: []const u8 = "";
        var first = true;
        for (names) |n| {
            if (std.mem.eql(u8, n, skip)) continue;
            if (!first) r = r ++ sep;
            r = r ++ n;
            first = false;
        }
        return r;
    }
}

fn repeatSkip(
    comptime names: []const []const u8,
    comptime skip: []const u8,
    comptime token: []const u8,
    comptime sep: []const u8,
) []const u8 {
    comptime {
        var r: []const u8 = "";
        var first = true;
        for (names) |n| {
            if (std.mem.eql(u8, n, skip)) continue;
            if (!first) r = r ++ sep;
            r = r ++ token;
            first = false;
        }
        return r;
    }
}

fn setClause(
    comptime names: []const []const u8,
    comptime skip: []const u8,
) []const u8 {
    comptime {
        var r: []const u8 = "";
        var first = true;
        for (names) |n| {
            if (std.mem.eql(u8, n, skip)) continue;
            if (!first) r = r ++ ", ";
            r = r ++ n ++ " = ?";
            first = false;
        }
        return r;
    }
}

// ── DDL：编译期建表/删表 ─────────────────────────────────────────────

/// 编译期 DDL 生成器。从实体结构体生成跨后端的 CREATE TABLE / DROP TABLE。
///
///     const ddl = sql.Table(User, .mysql);
///     try db.exec(ddl.create, .{});         // CREATE TABLE IF NOT EXISTS ...
///     try db.exec(ddl.drop, .{});           // DROP TABLE IF EXISTS ...
///     try db.exec(ddl.truncate, .{});       // TRUNCATE / DELETE FROM
pub fn Table(comptime Entity: type, comptime backend: Backend) type {
    if (!@hasDecl(Entity, "table"))
        @compileError(@typeName(Entity) ++ " 缺少 pub const table");

    const info = @typeInfo(Entity).@"struct";
    const tbl: []const u8 = Entity.table;
    const pk: []const u8 = if (@hasDecl(Entity, "primary_key"))
        Entity.primary_key
    else
        "id";

    return struct {
        pub const create: []const u8 = buildCreate(
            info.field_names,
            info.field_types,
            tbl,
            pk,
            backend,
        );

        pub const drop: []const u8 = "DROP TABLE IF EXISTS " ++ tbl;

        pub const truncate: []const u8 = if (backend == .sqlite)
            "DELETE FROM " ++ tbl
        else
            "TRUNCATE TABLE " ++ tbl;
    };
}

fn buildCreate(
    comptime names: []const []const u8,
    comptime types: []const type,
    comptime tbl: []const u8,
    comptime pk: []const u8,
    comptime backend: Backend,
) []const u8 {
    comptime {
        // SQL Server 不支持 IF NOT EXISTS，用 IF OBJECT_ID 包裹
        var sql_str: []const u8 = if (backend == .mssql)
            "IF OBJECT_ID(N'" ++ tbl ++ "', N'U') IS NULL BEGIN CREATE TABLE " ++ tbl ++ " ("
        else
            "CREATE TABLE IF NOT EXISTS " ++ tbl ++ " (";
        for (names, types, 0..) |name, T, i| {
            if (i > 0) sql_str = sql_str ++ ", ";
            sql_str = sql_str ++ name ++ " " ++ columnDef(T, name, pk, backend);
        }
        sql_str = sql_str ++ ")";
        // MySQL 默认 utf8mb4
        if (backend == .mysql) {
            sql_str = sql_str ++ " ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";
        }
        if (backend == .mssql) {
            sql_str = sql_str ++ " END";
        }
        return sql_str;
    }
}

/// 生成完整列定义（base type + nullability）。
fn columnDef(
    comptime T: type,
    comptime name: []const u8,
    comptime pk: []const u8,
    comptime backend: Backend,
) []const u8 {
    const info = @typeInfo(T);
    if (info == .optional) {
        // optional → base type WITHOUT "NOT NULL"，加 "NULL"
        return baseColumnType(info.optional.child, name, pk, backend, true);
    }
    return baseColumnType(T, name, pk, backend, false);
}

/// 生成列的 SQL 类型声明。nullable=true 时省略 NOT NULL、加 NULL。
fn baseColumnType(
    comptime T: type,
    comptime name: []const u8,
    comptime pk: []const u8,
    comptime backend: Backend,
    comptime nullable: bool,
) []const u8 {
    const is_pk = std.mem.eql(u8, name, pk);
    const info = @typeInfo(T);
    const not_null: []const u8 = if (nullable) "" else " NOT NULL";
    const null_suffix: []const u8 = if (nullable) " NULL" else "";

    // 主键整型（主键始终 NOT NULL，忽略 nullable）
    if (is_pk) {
        if (T == u64 or T == i64 or T == u32 or T == i32) {
            return switch (backend) {
                .mysql => intKeyword(T) ++ " NOT NULL AUTO_INCREMENT PRIMARY KEY",
                .sqlite => "INTEGER PRIMARY KEY",
                .mssql => intKeyword(T) ++ " NOT NULL IDENTITY(1,1) PRIMARY KEY",
            };
        }
    }

    // 整型
    if (T == u8 or T == i8) return "TINYINT" ++ not_null ++ null_suffix;
    if (T == u16 or T == i16) return "SMALLINT" ++ not_null ++ null_suffix;
    if (T == u32 or T == i32) return if (backend == .sqlite) "INTEGER" ++ not_null ++ null_suffix else "INT" ++ not_null ++ null_suffix;
    if (T == u64 or T == i64) return switch (backend) {
        .mysql, .mssql => "BIGINT" ++ not_null ++ null_suffix,
        .sqlite => "INTEGER" ++ not_null ++ null_suffix,
    };

    // 浮点
    if (T == f32) return "FLOAT" ++ not_null ++ null_suffix;
    if (T == f64) return "DOUBLE" ++ not_null ++ null_suffix;

    // 布尔
    if (T == bool) return switch (backend) {
        .mysql => "TINYINT(1)" ++ not_null ++ " DEFAULT 0" ++ null_suffix,
        .sqlite => "INTEGER" ++ not_null ++ " DEFAULT 0" ++ null_suffix,
        .mssql => "BIT" ++ not_null ++ " DEFAULT 0" ++ null_suffix,
    };

    // 字符串切片 → VARCHAR
    if (T == []const u8) return switch (backend) {
        .mysql, .mssql => "VARCHAR(255)" ++ not_null ++ null_suffix,
        .sqlite => "TEXT" ++ not_null ++ null_suffix,
    };

    // 定长数组 [N]u8 → CHAR(N)
    if (info == .array and info.array.child == u8) {
        const len = info.array.len;
        return switch (backend) {
            .mysql, .mssql => std.fmt.comptimePrint("CHAR({d})", .{len}) ++ not_null ++ null_suffix,
            .sqlite => "TEXT" ++ not_null ++ null_suffix,
        };
    }

    // Blob
    if (T == Blob) return switch (backend) {
        .mysql => "BLOB" ++ not_null ++ null_suffix,
        .sqlite => "BLOB" ++ not_null ++ null_suffix,
        .mssql => "VARBINARY(MAX)" ++ not_null ++ null_suffix,
    };

    @compileError("Table: unsupported field type " ++ @typeName(T) ++ " for column '" ++ name ++ "'");
}

fn intKeyword(comptime T: type) []const u8 {
    if (T == u64 or T == i64) return "BIGINT";
    if (T == u32 or T == i32) return "INT";
    if (T == u16 or T == i16) return "SMALLINT";
    return "INT";
}
