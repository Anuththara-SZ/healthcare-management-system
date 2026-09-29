const router = require('express').Router();
const c = require('../controllers/billing.controller');
const v = require('../validators/billing.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, audit('bills'));
router.post('/', authorize('admin'), v.create, validate, c.create);
router.get('/', authorize('admin', 'patient'), c.list);
router.patch('/:id/pay', authorize('admin', 'patient'), v.pay, validate, c.pay);

module.exports = router;
