const svc = require('../services/doctor.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.list = asyncHandler(async (req, res) => ok(res, await svc.list(req.query.department_id)));
exports.get = asyncHandler(async (req, res) => ok(res, await svc.get(req.params.id)));
