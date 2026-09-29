const router = require('express').Router();
const c = require('../controllers/prescription.controller');
const v = require('../validators/prescription.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('prescriptions'));
router.post('/', authorize('doctor'), v.create, validate, c.create);
router.get('/', authorize('doctor', 'pharmacist', 'patient', 'admin'), c.list);
router.patch('/:id/dispense', authorize('pharmacist'), c.dispense);

module.exports = router;
