const ApiError = require('../utils/ApiError');
const { isDbReady } = require('../config/db');

// Accounts, comments and watchlists need MongoDB. Guests can still browse without it.
module.exports = function needDb(req, res, next) {
  if (!isDbReady()) return next(new ApiError(503, 'Database is offline. Start MongoDB to use accounts and comments.'));
  next();
};
