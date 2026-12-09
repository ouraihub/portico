CREATE TABLE projects (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    detail TEXT NOT NULL,
    due_date TEXT,
    UNIQUE (user_id, id)
) STRICT;

CREATE TABLE tasks (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_id TEXT,
    title TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('待办','进行中','待验收','已完成')),
    priority TEXT NOT NULL CHECK (priority IN ('高','普通')),
    urgent INTEGER NOT NULL CHECK (urgent IN (0,1)),
    due_date TEXT,
    due_time TEXT,
    description TEXT NOT NULL,
    tags TEXT NOT NULL,
    subtasks TEXT NOT NULL,
    created_on TEXT,
    completed_on TEXT,
    status_before_completion TEXT CHECK (status_before_completion IN ('待办','进行中','待验收')),
    reminder_minutes INTEGER CHECK (reminder_minutes IN (0, 5, 15, 60)),
    reminder_version INTEGER NOT NULL DEFAULT 0,
    reminder_acknowledged INTEGER NOT NULL DEFAULT 0 CHECK (reminder_acknowledged IN (0, 1)),
    FOREIGN KEY (user_id, project_id) REFERENCES projects(user_id, id),
    CHECK (due_date IS NOT NULL OR due_time IS NULL),
    CHECK (status = '已完成' OR (completed_on IS NULL AND status_before_completion IS NULL))
) STRICT;
CREATE INDEX tasks_user_id ON tasks(user_id, id);
CREATE INDEX tasks_project ON tasks(user_id, project_id);
