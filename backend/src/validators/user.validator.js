const { body } = require('express-validator');

const create = [
  body('name').trim().isLength({ min: 2, max: 100 }),
  body('email').trim().isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').isIn(['patient', 'doctor', 'nurse', 'pharmacist', 'lab_staff', 'admin']).withMessage('Invalid role'),
];
const update = [
  body('name').optional().trim().isLength({ min: 2, max: 100 }),
  body('status').optional().isIn(['active', 'inactive']),
];

module.exports = { create, update };
