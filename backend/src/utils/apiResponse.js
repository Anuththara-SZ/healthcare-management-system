const ok = (res, data = null, message = 'OK', status = 200) =>
  res.status(status).json({ success: true, message, data });
const fail = (res, message, status = 400, errors) =>
  res.status(status).json({ success: false, message, ...(errors ? { errors } : {}) });
module.exports = { ok, fail };
