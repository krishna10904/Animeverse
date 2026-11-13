const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

const signToken = (user) => jwt.sign({ id: String(user._id), username: user.username }, jwtSecret, { expiresIn: '7d' });
const verifyToken = (token) => jwt.verify(token, jwtSecret);

module.exports = { signToken, verifyToken };
