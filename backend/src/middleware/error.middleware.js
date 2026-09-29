const logger = require('../utils/logger');
const { fail } = require('../utils/apiResponse');

const notFound = (req, res) => fail(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 'ER_DUP_ENTRY') { status = 409; message = 'A record with these details already exists'; }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') { status = 400; message = 'Referenced record does not exist'; }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') { status = 409; message = 'Record is in use and cannot be removed'; }
  if (status >= 500) {
    logger.error(err);
    if (process.env.NODE_ENV === 'production') message = 'Internal server error'; // never leak internals
  }
  return fail(res, message, status, err.errors);
};

module.exports = { notFound, errorHandler };
