const { body } = require('express-validator');

const record = [
  body('patient_id').isInt({ min: 1 }),
  body('diagnosis').trim().isLength({ min: 2, max: 255 }).withMessage('Diagnosis is required'),
];
const vitals = [
  body('patient_id').isInt({ min: 1 }),
  body('temperature').optional({ checkFalsy: true }).isFloat({ min: 30, max: 45 }).withMessage('Temperature must be 30-45'),
  body('pulse').optional({ checkFalsy: true }).isInt({ min: 20, max: 250 }).withMessage('Pulse must be 20-250'),
  body('weight').optional({ checkFalsy: true }).isFloat({ min: 1, max: 500 }),
  body('bp').optional({ checkFalsy: true }).matches(/^\d{2,3}\/\d{2,3}$/).withMessage('BP format is 120/80'),
];

module.exports = { record, vitals };
