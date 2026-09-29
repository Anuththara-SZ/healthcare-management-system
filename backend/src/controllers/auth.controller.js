const svc = require('../services/auth.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');
const { loginAttempts } = require('../config/metrics');

exports.register = asyncHandler(async (req, res) => ok(res, await svc.register(req.body), 'Registration successful', 201));

exports.login = asyncHandler(async (req, res) => {
  try {
    const data = await svc.login(req.body.email, req.body.password);
    loginAttempts.inc({ result: 'success' });
    return ok(res, data, 'Login successful');
  } catch (e) {
    loginAttempts.inc({ result: 'failure' });
    throw e;
  }
});

exports.me = asyncHandler(async (req, res) => ok(res, await svc.me(req.user.id)));
