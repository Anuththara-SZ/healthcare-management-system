const jwt = require('jsonwebtoken');
const { jwt: jwtConfig } = require('../config/env');
const { httpError } = require('../utils/helpers');

// Verifies the JWT in the Authorization header and sets req.user = { id, role, profileId }
const authenticate = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(httpError(401, 'Authentication required'));
  try {
    const p = jwt.verify(token, jwtConfig.secret);
    req.user = { id: p.id, role: p.role, profileId: p.profileId };
    next();
  } catch (e) {
    next(httpError(401, 'Invalid or expired token'));
  }
};

module.exports = { authenticate };
