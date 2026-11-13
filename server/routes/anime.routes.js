const router = require('express').Router();
const ctrl = require('../controllers/anime.controller');

router.get('/latest', ctrl.latest);
router.get('/top', ctrl.top);
router.get('/search', ctrl.search);
router.get('/trending/now', ctrl.trending);
router.use('/:id/comments', require('./comment.routes'));
router.get('/:id', ctrl.details);

module.exports = router;
