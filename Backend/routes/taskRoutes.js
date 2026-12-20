
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Task = require("../models/TaskModel.js");

const priorities = new Set(["Low", "Medium", "High"]);
const createFields = new Set(["title", "description", "priority", "dueDate"]);
const updateFields = new Set([...createFields, "completed"]);

function validateTaskInput(body, allowedFields, requireTitle = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be an object" };
  }

  const keys = Object.keys(body);
  const unknownField = keys.find((key) => !allowedFields.has(key));

  if (unknownField) {
    return { error: `Unknown field: ${unknownField}` };
  }

  if (requireTitle && !Object.hasOwn(body, "title")) {
    return { error: "Task title is required" };
  }

  if (keys.length === 0) {
    return { error: "At least one task field is required" };
  }

  const taskData = {};

  if (Object.hasOwn(body, "title")) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      return { error: "Task title must be a non-empty string" };
    }

    if (body.title.trim().length > 120) {
      return { error: "Task title must be 120 characters or fewer" };
    }

    taskData.title = body.title.trim();
  }

  if (Object.hasOwn(body, "description")) {
    if (typeof body.description !== "string") {
      return { error: "Task description must be a string" };
    }

    if (body.description.length > 1000) {
      return { error: "Task description must be 1000 characters or fewer" };
    }

    taskData.description = body.description;
  }

  if (Object.hasOwn(body, "priority")) {
    if (!priorities.has(body.priority)) {
      return { error: "Priority must be Low, Medium, or High" };
    }

    taskData.priority = body.priority;
  }

  if (Object.hasOwn(body, "dueDate")) {
    if (body.dueDate === null || body.dueDate === "") {
      taskData.dueDate = null;
    } else if (
      typeof body.dueDate !== "string" ||
      !/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(body.dueDate) ||
      Number.isNaN(Date.parse(body.dueDate))
    ) {
      return { error: "Due date must be a valid date string or null" };
    } else {
      const parsedDate = new Date(body.dueDate);

      if (parsedDate.toISOString().slice(0, 10) !== body.dueDate.slice(0, 10)) {
        return { error: "Due date must be a valid date string or null" };
      }

      taskData.dueDate = body.dueDate;
    }
  }

  if (Object.hasOwn(body, "completed")) {
    if (typeof body.completed !== "boolean") {
      return { error: "Completed must be a boolean" };
    }

    taskData.completed = body.completed;
  }

  return { taskData };
}

function isInvalidTaskId(id) {
  return !mongoose.isValidObjectId(id);
}

function sendDatabaseError(res, error, operation) {
  console.error(`Task ${operation} failed:`, error.message);

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: "Invalid task data" });
  }

  return res.status(500).json({ message: "Unable to process task request" });
}

// Add a new task
router.post("/", async (req, res) => {
  const { taskData, error } = validateTaskInput(req.body, createFields, true);

  if (error) {
    return res.status(400).json({ message: error });
  }

  try {
    const savedTask = await new Task(taskData).save();
    res.status(201).json(savedTask);
  } catch (error) {
    return sendDatabaseError(res, error, "creation");
  }
});

// Get all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    return sendDatabaseError(res, error, "retrieval");
  }
});

// Update a task
router.put("/:id", async (req, res) => {
  if (isInvalidTaskId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  const { taskData, error } = validateTaskInput(req.body, updateFields);

  if (error) {
    return res.status(400).json({ message: error });
  }

  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      taskData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    return sendDatabaseError(res, error, "update");
  }
});

// Delete a task
router.delete("/:id", async (req, res) => {
  if (isInvalidTaskId(req.params.id)) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    return sendDatabaseError(res, error, "deletion");
  }
});

module.exports = router;
