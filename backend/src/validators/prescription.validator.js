const { body } = require('express-validator');

const create = [
  body('patient_id').isInt({ min: 1 }),
  body('items').isArray({ min: 1 }).withMessage('Add at least one medicine'),
  body('items.*.medicine_id').isInt({ min: 1 }),
  body('items.*.dosage').trim().notEmpty().withMessage('Dosage is required'),
  body('items.*.quantity').optional({ checkFalsy: true }).isInt({ min: 1 }),
];
const medicine = [
  body('name').trim().notEmpty(),
  body('unit_price').isFloat({ min: 0 }),
  body('stock_qty').isInt({ min: 0 }),
];
const labRequest = [body('patient_id').isInt({ min: 1 }), body('test_id').isInt({ min: 1 })];
const labResult = [body('request_id').isInt({ min: 1 }), body('result_text').trim().notEmpty().withMessage('Result is required')];

module.exports = { create, medicine, labRequest, labResult };
