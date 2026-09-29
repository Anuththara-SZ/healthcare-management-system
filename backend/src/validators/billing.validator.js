const { body } = require('express-validator');

const create = [
  body('patient_id').isInt({ min: 1 }),
  body('items').isArray({ min: 1 }).withMessage('Add at least one bill item'),
  body('items.*.description').trim().notEmpty(),
  body('items.*.amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than 0'),
];
const pay = [body('method').optional().isIn(['cash', 'card', 'online'])];
const department = [body('name').trim().isLength({ min: 2, max: 100 })];

module.exports = { create, pay, department };
