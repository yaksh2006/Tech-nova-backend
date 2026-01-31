const express = require('express');
const router = express.Router();
const { getClassLeaderboard, getSchoolLeaderboard } = require('../controllers/leaderboardController');
const { getAllBadges } = require('../controllers/badgeController');

router.get('/leaderboard/class', getClassLeaderboard);
router.get('/leaderboard/school', getSchoolLeaderboard);
router.get('/badges', getAllBadges);

module.exports = router;