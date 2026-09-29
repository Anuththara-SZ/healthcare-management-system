const svc = require('../services/billing.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.create = asyncHandler(async (req, res) => ok(res, await svc.create(req.body), 'Bill created', 201));
exports.list = asyncHandler(async (req, res) => ok(res, await svc.list(req.user)));
exports.pay = asyncHandler(async (req, res) => ok(res, await svc.pay(req.user, req.params.id, req.body.method), 'Payment recorded'));
