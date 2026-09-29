const { query } = require('../config/db');
const logger = require('../utils/logger');

// audit('patients') -> writes an audit_logs row after every successful request on that route
const audit = (table) => (req, res, next) => {
  res.on('finish', () => {
    if (res.statusCode >= 400 || !req.user) return;
    const recordId = parseInt(req.params.id, 10) || null;
    query(
      'INSERT INTO audit_logs (user_id, action, table_name, record_id, ip) VALUES (?,?,?,?,?)',
      [req.user.id, req.method, table, recordId, req.ip]
    ).catch((e) => logger.error('audit log failed', e.message));
  });
  next();
};

module.exports = { audit };
