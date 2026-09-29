const svc = require('../services/lab.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler, httpError } = require('../utils/helpers');

exports.tests = asyncHandler(async (req, res) => ok(res, await svc.tests()));
exports.createRequest = asyncHandler(async (req, res) => {
  if (req.user.role !== 'doctor') throw httpError(403, 'Only doctors can request lab tests');
  return ok(res, await svc.createRequest(req.user.profileId, req.body), 'Lab test requested', 201);
});
exports.listRequests = asyncHandler(async (req, res) => ok(res, await svc.listRequests(req.user, req.query.status)));
exports.uploadResult = asyncHandler(async (req, res) => ok(res, await svc.uploadResult(req.user.id, req.body), 'Result uploaded', 201));
