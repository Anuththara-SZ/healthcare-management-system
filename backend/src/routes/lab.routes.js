const router = require('express').Router();
const c = require('../controllers/lab.controller');
const v = require('../validators/prescription.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('lab_requests'));
router.get('/tests', authorize('doctor', 'lab_staff', 'admin'), c.tests);
router.post('/requests', authorize('doctor'), v.labRequest, validate, c.createRequest);
router.get('/requests', authorize('doctor', 'lab_staff', 'patient', 'admin'), c.listRequests);
router.post('/results', authorize('lab_staff'), v.labResult, validate, c.uploadResult);

module.exports = router;
