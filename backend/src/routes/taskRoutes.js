const express = require('express');
const { body, param } = require('express-validator');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

// ─── Validation Rules ─────────────────────────────────────────────────────────
const taskValidationRules = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 3, max: 100 }).withMessage('Title must be 3–100 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),

  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done']).withMessage('Status must be todo, in-progress, or done'),

  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),

  body('dueDate')
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601().withMessage('Due date must be a valid ISO 8601 date'),

  body('tags')
    .optional()
    .custom((val) => {
      const arr = Array.isArray(val) ? val : (val || '').split(',');
      if (arr.length > 10) throw new Error('Maximum 10 tags allowed');
      return true;
    }),
];

const mongoIdRule = param('id').isMongoId().withMessage('Invalid task ID');

// ─── Routes ───────────────────────────────────────────────────────────────────
router.get('/', getAllTasks);
router.get('/:id', mongoIdRule, getTaskById);
router.post('/', taskValidationRules, createTask);
router.put('/:id', [mongoIdRule, ...taskValidationRules], updateTask);
router.patch('/:id/status', mongoIdRule, updateTaskStatus);
router.delete('/:id', mongoIdRule, deleteTask);

module.exports = router;
