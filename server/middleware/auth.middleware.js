const ApiError = require('../utils/ApiError');
const { verifyToken } = require('../services/token.service');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(new ApiError(401, 'Please log in first.'));
  try {
    req.user = verifyToken(token); // { id, username }
    next();
  } catch {
    next(new ApiError(401, 'Your session expired. Please log in again.'));
  }
}

module.exports = { requireAuth };
