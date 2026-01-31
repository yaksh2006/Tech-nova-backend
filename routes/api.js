const express = require('express');
const router = express.Router();
const syncRoutes = require('./sync');
router.use('/sync', syncRoutes);

// Import all route files
const authRoutes = require('./auth');
const userRoutes = require('./users');
const gameRoutes = require('./game');
const attendanceRoutes = require('./attendance');
const analyticsRoutes = require('./analytics'); // Make sure this line exists

//Use routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/game', gameRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/analytics', analyticsRoutes); // And this line too

module.exports = router;