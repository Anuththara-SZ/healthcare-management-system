const router = require('express').Router();
const c = require('../controllers/appointment.controller');
const v = require('../validators/appointment.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('appointments'));
router.post('/', authorize('patient', 'admin'), v.create, validate, c.create);
router.get('/', authorize('patient', 'doctor', 'admin'), c.list);
router.patch('/:id/status', authorize('doctor', 'admin'), v.status, validate, c.updateStatus);

module.exports = router;
