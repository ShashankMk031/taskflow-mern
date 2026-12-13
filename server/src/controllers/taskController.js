import mongoose from 'mongoose';
import Task, { PRIORITY_VALUES, STATUS_VALUES } from '../models/Task.js';

const createHttpError = (message, statusCode) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const validateObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createHttpError('Invalid task ID format', 400);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (status) {
      if (!STATUS_VALUES.includes(status)) {
        throw createHttpError('Invalid status filter value', 400);
      }
      filter.status = status;
    }

    if (priority) {
      if (!PRIORITY_VALUES.includes(priority)) {
        throw createHttpError('Invalid priority filter value', 400);
      }
      filter.priority = priority;
    }

    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    next(err);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);
    const task = await Task.findById(req.params.id);

    if (!task) {
      throw createHttpError('Task not found', 404);
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      throw createHttpError('Task title is required', 400);
    }

    const task = await Task.create({
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      priority: priority || 'Medium',
      status: status || 'Pending',
      dueDate: dueDate || null,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);

    const allowedFields = ['title', 'description', 'priority', 'status', 'dueDate'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.title !== undefined && (!updates.title || !String(updates.title).trim())) {
      throw createHttpError('Task title cannot be empty', 400);
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      throw createHttpError('Task not found', 404);
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    validateObjectId(req.params.id);
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      throw createHttpError('Task not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};
