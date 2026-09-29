// Mounted at /api/medicines
const router = require('express').Router();
const c = require('../controllers/pharmacy.controller');
const v = require('../validators/prescription.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(authenticate);
router.get('/', authorize('pharmacist', 'admin', 'doctor'), c.list); // doctors need the list to prescribe
router.post('/', authorize('pharmacist', 'admin'), v.medicine, validate, c.create);
router.put('/:id', authorize('pharmacist', 'admin'), c.update);

module.exports = router;
