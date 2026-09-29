const httpError = (status, message, errors) => Object.assign(new Error(message), { status, errors });
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const pick = (obj, keys) =>
  keys.reduce((acc, k) => (obj[k] !== undefined ? { ...acc, [k]: obj[k] } : acc), {});
module.exports = { httpError, asyncHandler, pick };
