const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { corsOrigin, nodeEnv } = require('./config/env');
const { register, metricsMiddleware } = require('./config/metrics');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();
app.set('trust proxy', 1); // behind the ALB / ingress
app.use(helmet());
app.use(cors({ origin: corsOrigin.split(','), credentials: true }));
app.use(express.json({ limit: '1mb' }));
if (nodeEnv !== 'test') app.use(morgan(nodeEnv === 'production' ? 'combined' : 'dev'));
app.use(metricsMiddleware);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
