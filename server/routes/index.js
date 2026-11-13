const router = require('express').Router();
const { isDbReady } = require('../config/db');
const { isProd } = require('../config/env');

router.use('/auth', require('./auth.routes'));
router.use('/anime', require('./anime.routes'));
router.use('/watchlist', require('./watchlist.routes'));

router.get('/health', (req, res) => res.json({ ok: true, db: isDbReady(), online: req.app.get('io').engine.clientsCount }));

if (!isProd) {
  router.get('/dev/simulate-release', require('../middleware/db.middleware'), require('../controllers/dev.controller').simulateRelease);
}

module.exports = router;
