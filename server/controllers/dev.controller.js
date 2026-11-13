const Anime = require('../models/Anime');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// Dev helper: pretend a new episode just dropped so you can see the live push
exports.simulateRelease = asyncHandler(async (req, res) => {
  const [item] = await Anime.aggregate([{ $sample: { size: 1 } }]);
  if (!item) throw new ApiError(404, 'Open the site once first so anime get cached.');
  req.app.get('io').emit('releases:update', { items: [item] });
  res.json({ pushed: item.title });
});
