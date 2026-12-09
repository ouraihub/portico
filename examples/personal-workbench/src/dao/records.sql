CREATE TABLE appointments (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    end_time TEXT,
    title TEXT NOT NULL,
    location TEXT,
    scope TEXT NOT NULL DEFAULT 'mine'
) STRICT;
CREATE INDEX appointments_user_date ON appointments(user_id, date, time, id);

CREATE TABLE entries (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    date TEXT,
    category TEXT,
    completed INTEGER NOT NULL DEFAULT 0,
    shared INTEGER NOT NULL DEFAULT 0,
    file_name TEXT,
    attachment BLOB,
    CHECK(kind IN ('files','reviews','notes','people'))
) STRICT;
CREATE INDEX entries_user_kind_date ON entries(user_id, kind, date, id);

CREATE TABLE messages (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    author TEXT NOT NULL,
    text TEXT NOT NULL,
    at TEXT NOT NULL,
    liked INTEGER NOT NULL DEFAULT 0
) STRICT;
CREATE INDEX messages_user_at ON messages(user_id, at, id);

CREATE TABLE settings (
    user_id TEXT PRIMARY KEY NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL DEFAULT '工作伙伴',
    compact INTEGER NOT NULL DEFAULT 0,
    notify_tasks INTEGER NOT NULL DEFAULT 1,
    notify_messages INTEGER NOT NULL DEFAULT 1,
    notify_email INTEGER NOT NULL DEFAULT 0,
    start_in_calendar INTEGER NOT NULL DEFAULT 0
) STRICT;
