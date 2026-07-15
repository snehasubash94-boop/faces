-- src/db/migrations/0001_init.sql
CREATE TABLE IF NOT EXISTS leads (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT,
  skin_type   TEXT,
  package_id  TEXT,
  notes       TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS products (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  brand       TEXT,
  category    TEXT NOT NULL,
  price       TEXT NOT NULL,
  description TEXT NOT NULL,
  image       TEXT NOT NULL,
  size        TEXT NOT NULL,
  skin_type   TEXT NOT NULL,
  directions  TEXT NOT NULL,
  ingredients TEXT NOT NULL, -- JSON array of strings
  features    TEXT NOT NULL, -- JSON array of strings
  published   INTEGER NOT NULL DEFAULT 1 -- 0/1 boolean
);
