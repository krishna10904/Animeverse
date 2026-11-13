const bcrypt = require('bcryptjs');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { signToken } = require('./token.service');

const publicUser = (u) => ({ id: String(u._id), username: u.username, email: u.email, watchlist: u.watchlist || [] });

async function registerUser({ username, email, password }) {
  const taken = await User.findOne({ $or: [{ email }, { username }] });
  if (taken) throw new ApiError(409, 'That username or email is already in use.');
  const user = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
  return { token: signToken(user), user: publicUser(user) };
}

async function loginUser({ email, password }) {
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) throw new ApiError(401, 'Wrong email or password.');
  return { token: signToken(user), user: publicUser(user) };
}

async function getProfile(id) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(401, 'Account no longer exists.');
  return publicUser(user);
}

module.exports = { registerUser, loginUser, getProfile };
