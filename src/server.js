const db = require("./db");
const createTaskRepo = require("./repositories/sqliteTaskRepo");
const createTaskService = require("./services/taskService");
const createTaskRoutes = require("./routes/tasks");
const createApp = require("./app");

const PORT = process.env.PORT || 3000;

const taskRepo = createTaskRepo(db);
const taskService = createTaskService(taskRepo);
const taskRouter = createTaskRoutes(taskService);
const app = createApp(taskRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Database: tasks.db`);
});

process.on("SIGINT", () => {
  db.close();
  process.exit(0);
});
