# Assignment 3 – Connecting to the Database

This is a continuation of Assignment 2. Instead of storing tasks in a PostgreSQL database with Docker, I replaced the storage layer with SQLite. The API endpoints stay exactly the same, only the database changes.

## What I changed

In the previous assignment, tasks were stored in a PostgreSQL database running inside Docker. For this one I swapped that out for SQLite using the `better-sqlite3` library. SQLite stores everything in a single file (`tasks.db`) so there's no server to set up or run separately.

The API routes, validation logic, and response format are all unchanged. Only `repositories/sqliteTaskRepo.js` and `src/db.js` are new.

## Why SQLite

I chose SQLite because the assignment asked for it, but also it genuinely makes sense for a simple project like this. There's no server to start, no connection string to configure, and the whole database is just a file sitting in the project folder. That file persists between server restarts which is the whole point of this assignment.

## Where the database file is

The file is called `tasks.db` and it gets created automatically in the root of the project when you run the server for the first time. It's in `.gitignore` so it won't be committed.

## How to run it

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

On first start you'll see:
```
Seeded 3 example tasks.
Server running on http://localhost:3000
Database: tasks.db
```

If you restart it, the seed message won't show up again because the code checks if the table is already empty before inserting.

## Endpoints

| Method | URL | What it does |
|--------|-----|-------------|
| GET | `/api/tasks` | get all tasks |
| GET | `/api/tasks/:id` | get one task |
| POST | `/api/tasks` | create a task |
| PUT | `/api/tasks/:id` | update title or done status |
| DELETE | `/api/tasks/:id` | delete a task |
| GET | `/api/tasks/stats` | get total/completed/pending count |

You can also filter and search:
- `GET /api/tasks?search=groceries` — searches by title using SQL LIKE
- `GET /api/tasks?done=true` — only shows completed tasks

## Error responses

Missing title on POST → 400
```json
{ "error": "title is required" }
```

Task not found → 404
```json
{ "error": "Task not found" }
```

## SQL queries I ran manually (Stage 4)

I opened `tasks.db` in DB Browser for SQLite and ran these:

```sql
-- see everything
SELECT * FROM tasks;

-- only done tasks
SELECT * FROM tasks WHERE done = 1;

-- count them
SELECT COUNT(*) FROM tasks;

-- mark all as done
UPDATE tasks SET done = 1;

-- delete completed ones
DELETE FROM tasks WHERE done = 1;
```

After running any of these, calling `GET /api/tasks` immediately shows the updated data since both the app and the viewer are reading the same file.

## Project structure

```
3rd Assignment/
├── package.json
├── .gitignore
├── tasks.db              ← created at runtime
└── src/
    ├── db.js             ← opens the db, creates table, seeds data
    ├── app.js            ← express setup
    ├── server.js         ← entry point
    ├── routes/
    │   └── tasks.js
    ├── services/
    │   └── taskService.js
    └── repositories/
        └── sqliteTaskRepo.js
```

## Persistence test

I created a task, restarted the server, and checked if it was still there. It was. That's the main thing that's different from using an in-memory array.

---

Tushar Jain – FlyRank Internship, Assignment 3
