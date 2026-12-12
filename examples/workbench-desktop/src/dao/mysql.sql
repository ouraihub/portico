CREATE TABLE users (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    email VARBINARY(254) NOT NULL UNIQUE,
    name VARBINARY(160) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE sessions (
    token_hash VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    expires_at BIGINT NOT NULL,
    INDEX sessions_expiry (expires_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE projects (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    name TEXT NOT NULL,
    detail MEDIUMTEXT NOT NULL,
    due_date TEXT,
    UNIQUE (user_id, id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE tasks (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    project_id VARBINARY(128),
    title TEXT NOT NULL,
    status VARBINARY(16) NOT NULL CHECK (status IN ('todo','in_progress','in_review','completed')),
    priority VARBINARY(16) NOT NULL CHECK (priority IN ('high','normal')),
    urgent BIGINT NOT NULL CHECK (urgent IN (0,1)),
    due_date TEXT,
    due_time TEXT,
    description MEDIUMTEXT NOT NULL,
    tags MEDIUMTEXT NOT NULL,
    subtasks MEDIUMTEXT NOT NULL,
    created_on TEXT,
    completed_on TEXT,
    status_before_completion VARBINARY(16) CHECK (status_before_completion IN ('todo','in_progress','in_review')),
    reminder_minutes BIGINT CHECK (reminder_minutes IN (0, 5, 15, 60)),
    reminder_version BIGINT NOT NULL DEFAULT 0,
    reminder_acknowledged BIGINT NOT NULL DEFAULT 0 CHECK (reminder_acknowledged IN (0, 1)),
    revision BIGINT NOT NULL DEFAULT 1,
    INDEX tasks_user_id (user_id, id),
    INDEX tasks_project (user_id, project_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id, project_id) REFERENCES projects(user_id, id),
    CHECK (due_date IS NOT NULL OR due_time IS NULL),
    CHECK (status = 'completed' OR (completed_on IS NULL AND status_before_completion IS NULL))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE appointments (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    date VARCHAR(64) NOT NULL,
    time VARCHAR(64) NOT NULL,
    end_time TEXT,
    title TEXT NOT NULL,
    location TEXT,
    scope TEXT NOT NULL DEFAULT ('mine'),
    INDEX appointments_user_date (user_id, date, time, id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE entries (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    kind VARCHAR(16) NOT NULL,
    title TEXT NOT NULL,
    detail MEDIUMTEXT NOT NULL DEFAULT (''),
    date VARCHAR(64),
    category TEXT,
    completed BIGINT NOT NULL DEFAULT 0,
    shared BIGINT NOT NULL DEFAULT 0,
    file_name TEXT,
    attachment MEDIUMBLOB,
    CHECK (kind IN ('files','reviews','notes','people')),
    INDEX entries_user_kind_date (user_id, kind, date, id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE messages (
    id VARBINARY(128) PRIMARY KEY NOT NULL,
    user_id VARBINARY(128) NOT NULL,
    author TEXT NOT NULL,
    text TEXT NOT NULL,
    at VARCHAR(64) NOT NULL,
    liked BIGINT NOT NULL DEFAULT 0,
    INDEX messages_user_at (user_id, at, id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE settings (
    user_id VARBINARY(128) PRIMARY KEY NOT NULL,
    name TEXT NOT NULL DEFAULT (''),
    compact BIGINT NOT NULL DEFAULT 0,
    notify_tasks BIGINT NOT NULL DEFAULT 1,
    notify_messages BIGINT NOT NULL DEFAULT 1,
    notify_email BIGINT NOT NULL DEFAULT 0,
    start_in_calendar BIGINT NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE disabled_users (
    user_id VARBINARY(128) PRIMARY KEY NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE workbench_schema (
    id BIGINT PRIMARY KEY NOT NULL CHECK (id = 1),
    version BIGINT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
