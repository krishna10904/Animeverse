const ApiError = require('../utils/ApiError');

function validateRegister(body = {}) {
  const username = String(body.username || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (username.length < 3 || username.length > 20) throw new ApiError(400, 'Username must be 3–20 characters.');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new ApiError(400, 'Enter a valid email address.');
  if (password.length < 6) throw new ApiError(400, 'Password must be at least 6 characters.');
  return { username, email, password };
}

function validateLogin(body = {}) {
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  if (!email || !password) throw new ApiError(400, 'Enter your email and password.');
  return { email, password };
}

module.exports = { validateRegister, validateLogin };
