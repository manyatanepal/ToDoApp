const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Function to validate task input
function validateTaskInput(data) {
  const { title, description, isCompleted, dueDate } = data;

  if (!title || typeof title !== 'string' || !title.trim()) {
    const error = new Error('Task title is required');
    error.statusCode = 400;
    throw error;
  }

  if (title.trim().length > 100) {
    const error = new Error('Title cannot exceed 100 characters');
    error.statusCode = 400;
    throw error;
  }

  if (
    isCompleted !== undefined &&
    typeof isCompleted !== 'boolean'
  ) {
    const error = new Error('isCompleted must be true or false');
    error.statusCode = 400;
    throw error;
  }

  if (
    description !== undefined &&
    typeof description !== 'string'
  ) {
    const error = new Error('Description must be a string');
    error.statusCode = 400;
    throw error;
  }

  if (
    dueDate !== undefined &&
    (isNaN(Date.parse(dueDate)) || typeof dueDate !== 'string')
  ) {
    const error = new Error('Invalid due date');
    error.statusCode = 400;
    throw error;
  }

  return {
    title: title.trim(),
    description,
    isCompleted: isCompleted ?? false,
    dueDate
  };
}

// CREATE TASK (POST)
router.post('/', async (req, res, next) => {
  try {
    const taskFields = validateTaskInput(req.body);

    const task = await Task.create(taskFields);

    res.status(201).json(task);

  } catch (error) {
    next(error);
  }
});

// GET ALL TASKS
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// GET AND FILTER TASKS
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === 'true';
    }

    const tasks = await Task.find(filter);

    res.status(200).json({
      count: tasks.length,
      tasks
    });

  } catch (error) {
    next(error);
  }
});

// GET TASK BY ID
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json(task);

  } catch (error) {
    next(error);
  }
});

// UPDATE TASK (PUT)
router.put('/:id', async (req, res, next) => {
  try {
    const { isCompleted } = req.body;

    if (typeof isCompleted !== 'boolean') {
      return res.status(400).json({
        message: 'isCompleted must be true or false'
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isCompleted },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.status(200).json(task);

  } catch (error) {
    next(error);
  }
});

// DELETE TASK (DELETE)
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      message: 'Task deleted successfully'
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;