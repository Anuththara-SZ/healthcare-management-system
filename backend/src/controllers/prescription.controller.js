const svc = require('../services/prescription.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler, httpError } = require('../utils/helpers');

exports.create = asyncHandler(async (req, res) => {
  if (req.user.role !== 'doctor') throw httpError(403, 'Only doctors can prescribe');
  return ok(res, await svc.create(req.user.profileId, req.body), 'Prescription created', 201);
});
exports.list = asyncHandler(async (req, res) => ok(res, await svc.list(req.user)));
exports.dispense = asyncHandler(async (req, res) => ok(res, await svc.dispense(req.params.id), 'Prescription dispensed'));
