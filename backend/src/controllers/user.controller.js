const svc = require('../services/user.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.list = asyncHandler(async (req, res) => ok(res, await svc.list()));
exports.create = asyncHandler(async (req, res) => ok(res, await svc.create(req.body), 'User created', 201));
exports.update = asyncHandler(async (req, res) => ok(res, await svc.update(req.params.id, req.body), 'User updated'));
exports.remove = asyncHandler(async (req, res) => { await svc.remove(req.params.id, req.user.id); return ok(res, null, 'User deleted'); });
