CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
email TEXT UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
name TEXT,
preferences TEXT, -- JSON string: {"diet":"vegetarian","cuisines":["Indian"]}
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);