const svc = require('../services/patient.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler, httpError } = require('../utils/helpers');

// A patient may only read/update their own profile
const guardOwn = (req) => {
  if (req.user.role === 'patient' && Number(req.params.id) !== req.user.profileId) throw httpError(403, 'You can only access your own data');
};

exports.list = asyncHandler(async (req, res) => ok(res, await svc.list(req.query.search)));
exports.get = asyncHandler(async (req, res) => { guardOwn(req); return ok(res, await svc.get(req.params.id)); });
exports.update = asyncHandler(async (req, res) => { guardOwn(req); return ok(res, await svc.update(req.params.id, req.body), 'Profile updated'); });
