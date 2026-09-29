const router = require('express').Router();
const c = require('../controllers/medicalRecord.controller');
const v = require('../validators/record.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('medical_records'));
router.post('/', authorize('doctor'), v.record, validate, c.create);
router.get('/patient/:id', authorize('doctor', 'patient'), c.listByPatient);

module.exports = router;
