const router = require('express').Router({ mergeParams: true }); // gets :id from the parent route
const ctrl = require('../controllers/comment.controller');
const needDb = require('../middleware/db.middleware');
const { requireAuth } = require('../middleware/auth.middleware');

router.use(needDb);
router.get('/', ctrl.list); // guests can read
router.post('/', requireAuth, ctrl.create);
router.delete('/:commentId', requireAuth, ctrl.remove);

module.exports = router;
