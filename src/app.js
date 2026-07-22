const express = require("express");

function createApp(taskRouter) {
  const app = express();
  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({
      message: "Tasks API is running",
      routes: {
        "GET /api/tasks": "list all tasks",
        "GET /api/tasks/:id": "get one task",
        "POST /api/tasks": "create a task",
        "PUT /api/tasks/:id": "update a task",
        "DELETE /api/tasks/:id": "delete a task",
        "GET /api/tasks/stats": "task counts",
        "GET /api/ping": "health check",
      },
    });
  });

  app.get("/api/ping", (req, res) => {
    res.json({
      status: "ok",
      uptime: Math.floor(process.uptime()),
      database: "SQLite",
    });
  });

  app.get("/api/info", (req, res) => {
    res.json({
      project: "Tasks API - Assignment 3",
      author: "Tushar Jain",
      version: "1.0.0",
    });
  });

  app.use("/api/tasks", taskRouter);

  // catch errors and send a json response instead of the default html page
  app.use((err, req, res, _next) => {
    console.error(err.message);
    res.status(err.status || 500).json({ error: err.message || "Something went wrong" });
  });

  return app;
}

module.exports = createApp;
