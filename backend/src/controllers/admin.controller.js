const svc = require('../services/admin.service');
const { ok } = require('../utils/apiResponse');
const { asyncHandler } = require('../utils/helpers');

exports.reports = asyncHandler(async (req, res) => ok(res, await svc.reports()));
exports.auditLogs = asyncHandler(async (req, res) => ok(res, await svc.auditLogs(req.query.limit)));
exports.departments = asyncHandler(async (req, res) => ok(res, await svc.departments()));
exports.createDepartment = asyncHandler(async (req, res) => ok(res, await svc.createDepartment(req.body), 'Department created', 201));
exports.updateDepartment = asyncHandler(async (req, res) => ok(res, await svc.updateDepartment(req.params.id, req.body), 'Department updated'));
exports.deleteDepartment = asyncHandler(async (req, res) => { await svc.deleteDepartment(req.params.id); return ok(res, null, 'Department deleted'); });
