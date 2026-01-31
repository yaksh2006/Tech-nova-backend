const Score = require("../models/Score");

// Save a new score
exports.saveScore = async (req, res) => {
  try {
    const { username, level, time, attempts } = req.body;
    const score = new Score({ username, level, time, attempts });
    await score.save();
    res.status(201).json({ success: true, score });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Get leaderboard (top 10)
exports.getLeaderboard = async (req, res) => {
  try {
    const scores = await Score.find().sort({ level: -1, time: 1 }).limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
