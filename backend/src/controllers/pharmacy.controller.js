const svc = require('../services/pharmacy.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.list = asyncHandler(async (req, res) => ok(res, await svc.list()));
exports.create = asyncHandler(async (req, res) => ok(res, await svc.create(req.body), 'Medicine added', 201));
exports.update = asyncHandler(async (req, res) => ok(res, await svc.update(req.params.id, req.body), 'Medicine updated'));
