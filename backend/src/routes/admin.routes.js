const router = require('express').Router();
const c = require('../controllers/admin.controller');
const v = require('../validators/billing.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(authenticate, authorize('admin'));
router.get('/reports', c.reports);
router.get('/audit-logs', c.auditLogs);
router.get('/departments', c.departments);
router.post('/departments', v.department, validate, c.createDepartment);
router.put('/departments/:id', c.updateDepartment);
router.delete('/departments/:id', c.deleteDepartment);

module.exports = router;
