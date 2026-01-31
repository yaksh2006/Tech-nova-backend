const Badge = require('../models/Badge');
const User = require('../models/User');
const GameProgress = require('../models/GameProgress');
const { checkBadgeCriteria } = require('../utils/badgeChecker');

exports.awardBadges = async (userId, progressData) => {
  try {
    const user = await User.findById(userId);
    if (!user) return [];

    const userProgress = await GameProgress.find({ userId });
    const badges = await Badge.find();
    const awardedBadges = [];

    for (const badge of badges) {
      const qualifies = await checkBadgeCriteria(user, badge, userProgress, progressData);
      if (qualifies && !user.badges.includes(badge.badgeId)) {
        user.badges.push(badge.badgeId);
        user.points += badge.points;
        awardedBadges.push(badge);
      }
    }

    if (awardedBadges.length > 0) {
      await user.save();
    }

    return awardedBadges;
  } catch (error) {
    console.error('Badge award error:', error);
    return [];
  }
};

exports.getAllBadges = async (req, res) => {
  try {
    const badges = await Badge.find();
    res.json({ success: true, badges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};