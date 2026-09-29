const client = require('prom-client');
const { pool } = require('./db');

client.collectDefaultMetrics();

const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});
const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5],
});
const appErrors = new client.Counter({
  name: 'app_errors_total',
  help: 'Unhandled application errors (5xx)',
});
const loginAttempts = new client.Counter({
  name: 'login_attempts_total',
  help: 'Login attempts by result',
  labelNames: ['result'],
});
new client.Gauge({
  name: 'db_pool_connections',
  help: 'Open connections in the MySQL pool',
  collect() {
    try { this.set(pool.pool._allConnections.length); } catch (e) { this.set(0); }
  },
});

const metricsMiddleware = (req, res, next) => {
  const end = httpDuration.startTimer();
  res.on('finish', () => {
    const route = req.route ? `${req.baseUrl}${req.route.path}` : 'unmatched';
    const labels = { method: req.method, route, status_code: res.statusCode };
    httpRequests.inc(labels);
    end(labels);
    if (res.statusCode >= 500) appErrors.inc();
  });
  next();
};

module.exports = { register: client.register, metricsMiddleware, loginAttempts };
