// handles the actual business logic for tasks
// repo gets passed in so we can swap the storage later if needed

function createTaskService(repo) {

  function getAllTasks(filters) {
    return repo.findAll(filters);
  }

  function getTask(id) {
    const parsed = Number(id);
    if (!Number.isInteger(parsed) || parsed < 1) {
      const err = new Error("ID must be a positive integer");
      err.status = 400;
      throw err;
    }

    const task = repo.findById(parsed);
    if (!task) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }

    return task;
  }

  function createTask(data) {
    if (!data || !data.title || typeof data.title !== "string" || !data.title.trim()) {
      const err = new Error("title is required");
      err.status = 400;
      throw err;
    }

    return repo.create({ title: data.title.trim() });
  }

  function updateTask(id, data) {
    const parsed = Number(id);
    if (!Number.isInteger(parsed) || parsed < 1) {
      const err = new Error("ID must be a positive integer");
      err.status = 400;
      throw err;
    }

    if (data.title !== undefined) {
      if (typeof data.title !== "string" || !data.title.trim()) {
        const err = new Error("title must be a non-empty string");
        err.status = 400;
        throw err;
      }
    }

    if (data.done !== undefined && typeof data.done !== "boolean") {
      const err = new Error("done must be true or false");
      err.status = 400;
      throw err;
    }

    const result = repo.update(parsed, {
      title: data.title !== undefined ? data.title.trim() : undefined,
      done: data.done,
    });

    if (!result) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }

    return result;
  }

  function deleteTask(id) {
    const parsed = Number(id);
    if (!Number.isInteger(parsed) || parsed < 1) {
      const err = new Error("ID must be a positive integer");
      err.status = 400;
      throw err;
    }

    const deleted = repo.remove(parsed);
    if (!deleted) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }

    return { message: `Task ${parsed} deleted` };
  }

  function getStats() {
    return repo.stats();
  }

  return { getAllTasks, getTask, createTask, updateTask, deleteTask, getStats };
}

module.exports = createTaskService;
