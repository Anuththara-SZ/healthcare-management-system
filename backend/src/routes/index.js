const router = require('express').Router();
const { query } = require('../config/db');
const { asyncHandler } = require('../utils/helpers');
const { apiLimiter } = require('../middleware/rateLimit.middleware');

// Health check used by Docker, Kubernetes probes and the Jenkins smoke test
router.get('/health', asyncHandler(async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', db: 'up', uptime: Math.round(process.uptime()) });
  } catch (e) {
    res.status(503).json({ status: 'degraded', db: 'down' });
  }
}));

router.use(apiLimiter);
router.use('/auth', require('./auth.routes'));
router.use('/users', require('./user.routes'));
router.use('/patients', require('./patient.routes'));
router.use('/doctors', require('./doctor.routes'));
router.use('/appointments', require('./appointment.routes'));
router.use('/records', require('./medicalRecord.routes'));
router.use('/vitals', require('./nurse.routes'));
router.use('/prescriptions', require('./prescription.routes'));
router.use('/medicines', require('./pharmacy.routes'));
router.use('/lab', require('./lab.routes'));
router.use('/bills', require('./billing.routes'));
router.use('/admin', require('./admin.routes'));

module.exports = router;
