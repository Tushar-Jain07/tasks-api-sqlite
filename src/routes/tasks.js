const { Router } = require("express");

function createTaskRoutes(taskService) {
  const router = Router();

  // get all tasks, with optional ?search and ?done filters
  router.get("/", (req, res, next) => {
    try {
      const tasks = taskService.getAllTasks({
        search: req.query.search,
        done: req.query.done,
      });
      res.json(tasks);
    } catch (err) {
      next(err);
    }
  });

  // this needs to be before /:id or express will match "stats" as an id
  router.get("/stats", (req, res, next) => {
    try {
      res.json(taskService.getStats());
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", (req, res, next) => {
    try {
      res.json(taskService.getTask(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  router.post("/", (req, res, next) => {
    try {
      const task = taskService.createTask(req.body);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  });

  router.put("/:id", (req, res, next) => {
    try {
      res.json(taskService.updateTask(req.params.id, req.body));
    } catch (err) {
      next(err);
    }
  });

  router.delete("/:id", (req, res, next) => {
    try {
      res.json(taskService.deleteTask(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = createTaskRoutes;
