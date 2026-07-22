const Database = require("better-sqlite3");
const path = require("path");

// keep the db file in the project root folder
const dbPath = path.join(__dirname, "..", "tasks.db");

const db = new Database(dbPath);

// WAL mode is generally faster for reads
db.pragma("journal_mode = WAL");

// create the table on first run if it doesn't exist yet
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT    NOT NULL,
    done       INTEGER NOT NULL DEFAULT 0,
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`);

// only seed example tasks if the table is empty
// this way restarting the server doesn't duplicate them
const row = db.prepare("SELECT COUNT(*) AS cnt FROM tasks").get();
if (row.cnt === 0) {
  const stmt = db.prepare("INSERT INTO tasks (title) VALUES (?)");
  stmt.run("Buy groceries");
  stmt.run("Read a book");
  stmt.run("Go for a run");
  console.log("Seeded 3 example tasks.");
}

module.exports = db;
