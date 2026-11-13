const asyncHandler = require('../utils/asyncHandler');
const { validateRegister, validateLogin } = require('../validators/auth.validator');
const authService = require('../services/auth.service');

exports.register = asyncHandler(async (req, res) => {
  res.status(201).json(await authService.registerUser(validateRegister(req.body)));
});

exports.login = asyncHandler(async (req, res) => {
  res.json(await authService.loginUser(validateLogin(req.body)));
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ user: await authService.getProfile(req.user.id) });
});
