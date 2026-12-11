# backend

## Environment variables

| Variable | Used in | Purpose | Example |
|---|---|---|---|
| `DATABASE_URL` | `db.ts` | Postgres connection string for the pg pool | `postgres://app:secret@localhost:5432/mydb` |
| `USE_SQLITE` | `index.ts` | Set to `1` to use the SQLite connector instead of Postgres | `USE_SQLITE=1` |
| `SQLITE_PATH` | `db-sqlite.ts` | File path of the SQLite database (default: `contacts.db`) | `SQLITE_PATH=/tmp/test-contacts.db` |

## Examples

```bash
bun run index.ts
```

```bash
DATABASE_URL=postgres://app:secret@localhost:5432/mydb bun run index.ts
```

```bash
USE_SQLITE=1 SQLITE_PATH=/tmp/test-contacts.db bun run index.ts
```
