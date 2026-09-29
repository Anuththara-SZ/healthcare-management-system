const app = require('./app');
const { port, nodeEnv } = require('./config/env');
const { pool } = require('./config/db');
const logger = require('./utils/logger');

const server = app.listen(port, () => logger.info(`HMS API listening on :${port} (${nodeEnv})`));

const shutdown = (signal) => {
  logger.info(`${signal} received, shutting down`);
  server.close(async () => { await pool.end(); process.exit(0); });
  setTimeout(() => process.exit(1), 10000).unref();
};
['SIGTERM', 'SIGINT'].forEach((s) => process.on(s, () => shutdown(s)));
