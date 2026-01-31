const User = require('../models/User');
const GameProgress = require('../models/GameProgress');

exports.getClassLeaderboard = async (req, res) => {
  try {
    const { class: studentClass, subject, timeframe = 'all' } = req.query;
    
    let dateFilter = {};
    if (timeframe === 'week') {
      dateFilter = { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } };
    } else if (timeframe === 'month') {
      dateFilter = { createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } };
    }

    const leaderboard = await User.aggregate([
      { $match: { class: studentClass, role: 'student' } },
      {
        $lookup: {
          from: 'gameprogresses',
          let: { userId: '$_id' },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ['$userId', '$$userId'] },
                ...(subject && { subject }),
                ...dateFilter
              }
            },
            {
              $group: {
                _id: '$userId',
                totalScore: { $sum: '$score' },
                averageAccuracy: { $avg: '$score' },
                lessonsCompleted: { $sum: 1 }
              }
            }
          ],
          as: 'progress'
        }
      },
      { $unwind: { path: '$progress', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          username: 1,
          points: 1,
          badges: 1,
          totalScore: { $ifNull: ['$progress.totalScore', 0] },
          averageAccuracy: { $ifNull: ['$progress.averageAccuracy', 0] },
          lessonsCompleted: { $ifNull: ['$progress.lessonsCompleted', 0] }
        }
      },
      { $sort: { totalScore: -1, points: -1 } },
      { $limit: 20 }
    ]);

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSchoolLeaderboard = async (req, res) => {
  try {
    const { school, subject } = req.query;
    
    const leaderboard = await User.aggregate([
      { $match: { school, role: 'student' } },
      {
        $group: {
          _id: '$class',
          averageScore: { $avg: '$points' },
          totalStudents: { $sum: 1 },
          activeStudents: {
            $sum: {
              $cond: [{ $gt: ['$points', 0] }, 1, 0]
            }
          }
        }
      },
      { $sort: { averageScore: -1 } }
    ]);

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};