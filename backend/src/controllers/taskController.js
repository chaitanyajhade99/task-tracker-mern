const Task = require('../models/Task');
const { validationResult } = require('express-validator');

// Helper: send validation errors
const sendValidationErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  return null;
};

// ─── GET /api/tasks ───────────────────────────────────────────────────────────
// Query params: status, priority, search, sort, order, page, limit
const getAllTasks = async (req, res, next) => {
  try {
    const {
      status,
      priority,
      search,
      sort = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 100,
    } = req.query;

    const filter = {};

    if (status && ['todo', 'in-progress', 'done'].includes(status)) {
      filter.status = status;
    }
    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      filter.priority = priority;
    }
    if (search && search.trim()) {
      // Use regex for partial match (text index is for exact word matching)
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { tags: regex }];
    }

    const allowedSorts = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'title', 'status'];
    const sortField = allowedSorts.includes(sort) ? sort : 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;

    const skip = (Math.max(1, parseInt(page)) - 1) * Math.min(100, parseInt(limit));
    const limitNum = Math.min(100, parseInt(limit));

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limitNum)
        .lean({ virtuals: true }),
      Task.countDocuments(filter),
    ]);

    // Aggregate stats for the dashboard
    const [statsResult] = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const allStats = await Task.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = { todo: 0, 'in-progress': 0, done: 0, total: 0 };
    allStats.forEach(({ _id, count }) => {
      stats[_id] = count;
      stats.total += count;
    });

    res.json({
      success: true,
      data: tasks,
      pagination: { total, page: parseInt(page), limit: limitNum },
      stats,
    });
  } catch (err) {
    next(err);
  }
};

// ─── GET /api/tasks/:id ───────────────────────────────────────────────────────
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).lean({ virtuals: true });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ─── POST /api/tasks ──────────────────────────────────────────────────────────
const createTask = async (req, res, next) => {
  try {
    const validationErr = sendValidationErrors(req, res);
    if (validationErr) return;

    const { title, description, status, priority, dueDate, tags } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null,
      tags: Array.isArray(tags)
        ? tags.map((t) => t.trim()).filter(Boolean)
        : typeof tags === 'string'
        ? tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    });

    res.status(201).json({ success: true, data: task, message: 'Task created successfully' });
  } catch (err) {
    next(err);
  }
};

// ─── PUT /api/tasks/:id ───────────────────────────────────────────────────────
const updateTask = async (req, res, next) => {
  try {
    const validationErr = sendValidationErrors(req, res);
    if (validationErr) return;

    const { title, description, status, priority, dueDate, tags } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        status,
        priority,
        dueDate: dueDate || null,
        tags: Array.isArray(tags)
          ? tags.map((t) => t.trim()).filter(Boolean)
          : typeof tags === 'string'
          ? tags.split(',').map((t) => t.trim()).filter(Boolean)
          : [],
      },
      { new: true, runValidators: true }
    ).lean({ virtuals: true });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, data: task, message: 'Task updated successfully' });
  } catch (err) {
    next(err);
  }
};

// ─── PATCH /api/tasks/:id/status ─────────────────────────────────────────────
const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['todo', 'in-progress', 'done'].includes(status)) {
      return res.status(422).json({
        success: false,
        message: 'Status must be one of: todo, in-progress, done',
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean({ virtuals: true });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, data: task, message: 'Status updated' });
  } catch (err) {
    next(err);
  }
};

// ─── DELETE /api/tasks/:id ────────────────────────────────────────────────────
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
