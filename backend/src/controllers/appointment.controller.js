const svc = require('../services/appointment.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.create = asyncHandler(async (req, res) => {
  const patient_id = req.user.role === 'patient' ? req.user.profileId : req.body.patient_id;
  return ok(res, await svc.create({ ...req.body, patient_id }), 'Appointment booked', 201);
});
exports.list = asyncHandler(async (req, res) => ok(res, await svc.list(req.user)));
exports.updateStatus = asyncHandler(async (req, res) => ok(res, await svc.updateStatus(req.params.id, req.body.status, req.user), 'Status updated'));
