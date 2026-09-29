// Vitals are mounted at /api/vitals
const router = require('express').Router();
const c = require('../controllers/nurse.controller');
const v = require('../validators/record.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, authorize('nurse', 'doctor'), audit('vitals'));
router.post('/', authorize('nurse'), v.vitals, validate, c.recordVitals);
router.get('/patient/:id', c.listVitals);

module.exports = router;
