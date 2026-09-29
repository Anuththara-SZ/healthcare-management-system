const router = require('express').Router();
const c = require('../controllers/user.controller');
const v = require('../validators/user.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { audit } = require('../middleware/audit.middleware');

router.use(authenticate, authorize('admin'), audit('users'));
router.get('/', c.list);
router.post('/', v.create, validate, c.create);
router.put('/:id', v.update, validate, c.update);
router.delete('/:id', c.remove);

module.exports = router;
