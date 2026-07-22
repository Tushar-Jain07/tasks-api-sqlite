// all the database stuff for tasks lives here
// using better-sqlite3 which is synchronous (no async/await needed)

function createTaskRepo(db) {

  function findAll(filters = {}) {
    let query = "SELECT id, title, done, created_at, updated_at FROM tasks";
    const params = [];
    const where = [];

    if (filters.search) {
      where.push("title LIKE ?");
      params.push(`%${filters.search}%`);
    }

    if (filters.done !== undefined) {
      where.push("done = ?");
      params.push(filters.done === "true" ? 1 : 0);
    }

    if (where.length > 0) {
      query += " WHERE " + where.join(" AND ");
    }

    // sort alphabetically so the list always looks clean
    query += " ORDER BY title ASC";

    const rows = db.prepare(query).all(...params);
    return rows.map(toTask);
  }

  function findById(id) {
    const row = db.prepare(
      "SELECT id, title, done, created_at, updated_at FROM tasks WHERE id = ?"
    ).get(id);

    return row ? toTask(row) : null;
  }

  function create(data) {
    const result = db.prepare("INSERT INTO tasks (title) VALUES (?)").run(data.title);
    return findById(result.lastInsertRowid);
  }

  function update(id, data) {
    const fields = [];
    const values = [];

    if (data.title !== undefined) {
      fields.push("title = ?");
      values.push(data.title);
    }

    if (data.done !== undefined) {
      fields.push("done = ?");
      values.push(data.done ? 1 : 0);
    }

    // nothing was passed to update
    if (fields.length === 0) return findById(id);

    // always update the timestamp when something changes
    fields.push("updated_at = datetime('now')");
    values.push(id);

    const sql = `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`;
    const result = db.prepare(sql).run(...values);

    return result.changes > 0 ? findById(id) : null;
  }

  function remove(id) {
    const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
    return result.changes > 0;
  }

  // quick stats using SQL count instead of doing it in JS
  function stats() {
    return db.prepare(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN done = 1 THEN 1 ELSE 0 END) AS completed,
        SUM(CASE WHEN done = 0 THEN 1 ELSE 0 END) AS pending
      FROM tasks
    `).get();
  }

  // SQLite stores booleans as 0/1 integers, convert to true/false for the response
  function toTask(row) {
    return { ...row, done: row.done === 1 };
  }

  return { findAll, findById, create, update, remove, stats };
}

module.exports = createTaskRepo;
