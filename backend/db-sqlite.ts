import { Database } from "bun:sqlite";

const sqlite = new Database(process.env.SQLITE_PATH ?? "contacts.db");

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS contact_requests (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export const sqlitePool = {
  query: (text: string, params: unknown[] = []) => {
    const stmt = sqlite.query(text.replace(/\$\d+/g, "?"));
    const rows = stmt.all(...(params as never[]));
    return Promise.resolve({ rows });
  },
};
