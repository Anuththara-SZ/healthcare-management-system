const rateLimit = require('express-rate-limit');

const make = (windowMs, max, message) =>
  rateLimit({
    windowMs, max, standardHeaders: true, legacyHeaders: false,
    skip: () => process.env.NODE_ENV === 'test',
    message: { success: false, message },
  });

module.exports = {
  loginLimiter: make(15 * 60 * 1000, 20, 'Too many attempts, please try again in 15 minutes'),
  apiLimiter: make(60 * 1000, 300, 'Too many requests, please slow down'),
};
