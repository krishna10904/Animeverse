const User = require('../models/User');
const Anime = require('../models/Anime');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// Update + push the new list to every open tab/device of this user in real time
const change = (op) =>
  asyncHandler(async (req, res) => {
    const malId = Number(req.params.malId);
    if (!malId) throw new ApiError(400, 'Invalid id');
    const user = await User.findByIdAndUpdate(req.user.id, { [op]: { watchlist: malId } }, { new: true });
    req.app.get('io').to(`user:${req.user.id}`).emit('watchlist:update', user.watchlist);
    res.json(user.watchlist);
  });

exports.list = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  const docs = await Anime.find({ malId: { $in: user.watchlist } }).select('-synopsis').lean();
  docs.sort((a, b) => user.watchlist.indexOf(b.malId) - user.watchlist.indexOf(a.malId)); // newest first
  res.json(docs);
});

exports.add = change('$addToSet');
exports.remove = change('$pull');
