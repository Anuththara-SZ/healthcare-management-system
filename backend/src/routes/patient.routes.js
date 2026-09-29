const router = require('express').Router();
const c = require('../controllers/patient.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('patients'));
router.get('/', authorize('doctor', 'nurse', 'admin'), c.list);
router.get('/:id', authorize('doctor', 'nurse', 'admin', 'patient'), c.get);
router.put('/:id', authorize('doctor', 'nurse', 'admin', 'patient'), c.update);

module.exports = router;
