const { httpError } = require('../utils/helpers');

// authorize('doctor', 'admin') -> only those roles may continue
const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return next(httpError(401, 'Authentication required'));
  if (!roles.includes(req.user.role)) return next(httpError(403, 'You do not have permission to access this resource'));
  next();
};

module.exports = { authorize };
