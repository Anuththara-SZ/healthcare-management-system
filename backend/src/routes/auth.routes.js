const router = require('express').Router();
const c = require('../controllers/auth.controller');
const v = require('../validators/auth.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { loginLimiter } = require('../middleware/rateLimit.middleware');

router.post('/register', loginLimiter, v.register, validate, c.register);
router.post('/login', loginLimiter, v.login, validate, c.login);
router.get('/me', authenticate, c.me);

module.exports = router;
