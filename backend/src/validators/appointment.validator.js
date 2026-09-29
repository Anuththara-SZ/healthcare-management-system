const { body } = require('express-validator');

const create = [
  body('doctor_id').isInt({ min: 1 }).withMessage('doctor_id is required'),
  body('date').isISO8601().withMessage('date must be YYYY-MM-DD')
    .custom((v) => new Date(v) >= new Date(new Date().toDateString())).withMessage('date cannot be in the past'),
  body('time').matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/).withMessage('time must be HH:MM'),
  body('reason').optional().isLength({ max: 255 }),
];
const status = [body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']).withMessage('Invalid status')];

module.exports = { create, status };
