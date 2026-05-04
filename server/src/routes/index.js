const router = require('express').Router();
const authRoutes = require('./auth');
const movieRoutes = require('./movieRoutes');

router.use('/auth', authRoutes);
router.use('/movies', movieRoutes);

module.exports = router;