const Comment = require('../models/Comment');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const lastPost = new Map(); // userId -> timestamp (basic anti-spam)

exports.list = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ malId: Number(req.params.id) }).sort({ createdAt: -1 }).limit(50).lean();
  res.json(comments);
});

// Saved by REST, then pushed live to everyone in that anime's Socket.io room
exports.create = asyncHandler(async (req, res) => {
  const malId = Number(req.params.id);
  const text = String(req.body.text || '').trim();
  if (!malId) throw new ApiError(400, 'Invalid id');
  if (!text || text.length > 500) throw new ApiError(400, 'Comment must be 1–500 characters.');

  const now = Date.now();
  if (now - (lastPost.get(req.user.id) || 0) < 2000) throw new ApiError(429, 'Slow down a little before posting again.');
  lastPost.set(req.user.id, now);

  const comment = await Comment.create({ malId, user: req.user.id, username: req.user.username, text });
  const payload = comment.toObject();
  req.app.get('io').to(`anime:${malId}`).emit('comment:new', payload);
  res.status(201).json(payload);
});

exports.remove = asyncHandler(async (req, res) => {
  const comment = await Comment.findOneAndDelete({ _id: req.params.commentId, user: req.user.id });
  if (!comment) throw new ApiError(404, 'Comment not found.');
  req.app.get('io').to(`anime:${comment.malId}`).emit('comment:deleted', { id: String(comment._id), malId: comment.malId });
  res.json({ ok: true });
});
