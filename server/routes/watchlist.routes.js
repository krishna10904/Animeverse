const router = require('express').Router();
const ctrl = require('../controllers/watchlist.controller');
const needDb = require('../middleware/db.middleware');
const { requireAuth } = require('../middleware/auth.middleware');

router.use(needDb, requireAuth);
router.get('/', ctrl.list);
router.post('/:malId', ctrl.add);
router.delete('/:malId', ctrl.remove);

module.exports = router;
