const svc = require('../services/nurse.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler, httpError } = require('../utils/helpers');

exports.recordVitals = asyncHandler(async (req, res) => {
  if (req.user.role !== 'nurse') throw httpError(403, 'Only nurses can record vitals');
  return ok(res, await svc.recordVitals(req.user.profileId, req.body), 'Vitals recorded', 201);
});
exports.listVitals = asyncHandler(async (req, res) => ok(res, await svc.listVitals(req.params.id)));
