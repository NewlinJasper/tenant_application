const taskModel = require("../models/taskModel");
const activityLogModel = require("../models/activityLogModel");

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;
    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }

    const id = await taskModel.create({
      title,
      description,
      status,
      priority,
      dueDate,
      assignedTo,
      createdBy: req.user.userId,
      organizationId: req.user.organizationId
    });

    await activityLogModel.create({
      userId: req.user.userId,
      taskId: id,
      action: "created"
    });

    const task = await taskModel.findById(id, req.user.organizationId);
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const filters = {
      status: req.query.status,
      priority: req.query.priority
    };
    let tasks = await taskModel.listByOrganization(req.user.organizationId, filters);

    if (req.user.role === "member") {
      tasks = tasks.filter(
        (task) => task.created_by === req.user.userId || task.assigned_to === req.user.userId || !task.assigned_to
      );
    }

    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    const existingTask = await taskModel.findById(taskId, req.user.organizationId);
    if (!existingTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (req.user.role === "member" && existingTask.created_by !== req.user.userId) {
      return res.status(403).json({ message: "Members can only update tasks they created" });
    }

    const fields = {
      title: req.body.title || existingTask.title,
      description: req.body.description ?? existingTask.description,
      status: req.body.status || existingTask.status,
      priority: req.body.priority || existingTask.priority,
      dueDate: req.body.dueDate || existingTask.due_date,
      assignedTo: req.body.assignedTo ?? existingTask.assigned_to
    };

    await taskModel.update(taskId, req.user.organizationId, fields);
    await activityLogModel.create({ userId: req.user.userId, taskId, action: "updated" });

    const updatedTask = await taskModel.findById(taskId, req.user.organizationId);
    return res.json(updatedTask);
  } catch (error) {
    return next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    const existingTask = await taskModel.findById(taskId, req.user.organizationId);
    if (!existingTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (req.user.role === "member" && existingTask.created_by !== req.user.userId) {
      return res.status(403).json({ message: "Members can only delete tasks they created" });
    }

    await taskModel.remove(taskId, req.user.organizationId);
    await activityLogModel.create({ userId: req.user.userId, taskId, action: "deleted" });
    return res.json({ message: "Task deleted successfully" });
  } catch (error) {
    return next(error);
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
