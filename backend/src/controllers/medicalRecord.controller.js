const svc = require('../services/medicalRecord.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler, httpError } = require('../utils/helpers');

exports.create = asyncHandler(async (req, res) => {
  if (req.user.role !== 'doctor') throw httpError(403, 'Only doctors can write medical records');
  return ok(res, await svc.create(req.user.profileId, req.body), 'Record saved', 201);
});
exports.listByPatient = asyncHandler(async (req, res) => {
  if (req.user.role === 'patient' && Number(req.params.id) !== req.user.profileId) throw httpError(403, 'You can only view your own records');
  return ok(res, await svc.listByPatient(req.params.id));
});
