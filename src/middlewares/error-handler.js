const { error } = require('../libs/logger');

function errorHandler(err, _req, res, _next) {
  error(err?.message || 'Unexpected error');
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = { errorHandler };
