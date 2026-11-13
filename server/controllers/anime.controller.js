const Anime = require('../models/Anime');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { isDbReady } = require('../config/db');
const { jikan, normalize, saveToDb, getList } = require('../services/jikan.service');
const { getTrending, bumpView } = require('../services/trending.service');

exports.latest = asyncHandler(async (req, res) => {
  res.json(await getList('/seasons/now?limit=24&sfw=true', () => Anime.find().sort({ updatedAt: -1 }).limit(24).lean()));
});

exports.top = asyncHandler(async (req, res) => {
  res.json(await getList('/top/anime?limit=24&sfw=true', () => Anime.find().sort({ score: -1 }).limit(24).lean()));
});

exports.search = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json([]);
  res.json(
    await getList(`/anime?q=${encodeURIComponent(q)}&limit=24&sfw=true&order_by=popularity`, () =>
      Anime.find({ $text: { $search: q } }).limit(24).lean()
    )
  );
});

exports.trending = asyncHandler(async (req, res) => {
  res.json(isDbReady() ? await getTrending() : []);
});

// Details also count as a "view" for the live trending leaderboard
exports.details = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new ApiError(400, 'Invalid id');
  try {
    const item = normalize((await jikan(`/anime/${id}/full`)).data);
    await saveToDb([item]);
    if (isDbReady()) bumpView(req.app.get('io'), id);
    res.json(item);
  } catch {
    const cached = isDbReady() ? await Anime.findOne({ malId: id }).lean() : null;
    if (!cached) throw new ApiError(404, 'Anime not found');
    res.json(cached);
  }
});
