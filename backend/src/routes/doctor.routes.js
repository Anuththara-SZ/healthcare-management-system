const router = require('express').Router();
const c = require('../controllers/doctor.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate); // all logged-in users
router.get('/', c.list);
router.get('/:id', c.get);

module.exports = router;
