const express = require("express");
const router = express.Router();
const { saveScore, getLeaderboard } = require("../controllers/scoreController");

router.post("/", saveScore);       // Save score
router.get("/", getLeaderboard);   // Fetch leaderboard

module.exports = router;
