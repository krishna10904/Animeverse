const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const needDb = require('../middleware/db.middleware');
const { requireAuth } = require('../middleware/auth.middleware');

router.use(needDb);
router.post('/register', ctrl.register);
router.post('/login', ctrl.login);
router.get('/me', requireAuth, ctrl.me);

module.exports = router;
