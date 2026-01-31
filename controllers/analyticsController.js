const mongoose = require('mongoose');
const GameProgress = require('../models/GameProgress');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// Get learning gaps for a class, subject, or topic
exports.getLearningGaps = async (req, res) => {
  try {
    const { class: studentClass, subject, topic } = req.query;
    
    const matchStage = { 'user.class': studentClass };
    if (subject) matchStage.subject = subject;
    if (topic) matchStage.topic = topic;

    const learningGaps = await GameProgress.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      { $match: matchStage },
      {
        $group: {
          _id: {
            topic: '$topic',
            subject: '$subject'
          },
          averageScore: { $avg: '$score' },
          totalStudents: { $addToSet: '$userId' },
          totalAttempts: { $sum: 1 },
          lowPerformers: {
            $sum: {
              $cond: [{ $lt: ['$score', 50] }, 1, 0]
            }
          }
        }
      },
      {
        $match: {
          $or: [
            { averageScore: { $lt: 60 } },
            { lowPerformers: { $gt: 0 } }
          ]
        }
      },
      { $sort: { averageScore: 1 } }
    ]);

    res.json({ success: true, learningGaps });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get analytics for a specific class
exports.getClassAnalytics = async (req, res) => {
  try {
    const { class: studentClass } = req.params;
    
    const analytics = await User.aggregate([
      { $match: { class: studentClass, role: 'student' } },
      {
        $lookup: {
          from: 'gameprogresses',
          localField: '_id',
          foreignField: 'userId',
          as: 'progress'
        }
      },
      {
        $project: {
          username: 1,
          points: 1,
          badges: 1,
          progressCount: { $size: '$progress' },
          averageScore: { $avg: '$progress.score' },
          totalScore: { $sum: '$progress.score' },
          subjects: { $setUnion: ['$progress.subject'] }
        }
      }
    ]);

    res.json({ success: true, analytics });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get analytics for a district
exports.getDistrictAnalytics = async (req, res) => {
  try {
    const { district } = req.params;
    
    const districtStats = await User.aggregate([
      { $match: { district, role: 'student' } },
      {
        $group: {
          _id: {
            class: '$class',
            school: '$school'
          },
          totalStudents: { $sum: 1 },
          activeStudents: {
            $sum: {
              $cond: [{ $gt: ['$points', 0] }, 1, 0]
            }
          },
          averagePoints: { $avg: '$points' },
          totalBadges: { $sum: { $size: '$badges' } }
        }
      },
      { $sort: { '_id.class': 1 } }
    ]);

    res.json({ success: true, districtStats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get progress for a specific student over a period of time
exports.getStudentProgress = async (req, res) => {
  try {
    const { studentId, days = 30 } = req.params;
    
    // Convert studentId to ObjectId if it's not already
    const objectId = mongoose.Types.ObjectId.isValid(studentId) 
      ? new mongoose.Types.ObjectId(studentId)
      : studentId;
    
    const progress = await GameProgress.aggregate([
      {
        $match: {
          userId: objectId,
          createdAt: { $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            subject: '$subject',
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }
          },
          totalScore: { $sum: '$score' },
          totalLessons: { $sum: 1 },
          averageAccuracy: { $avg: '$score' }
        }
      },
      {
        $group: {
          _id: '$_id.subject',
          dailyProgress: {
            $push: {
              date: '$_id.date',
              score: '$totalScore',
              lessons: '$totalLessons',
              accuracy: '$averageAccuracy'
            }
          },
          totalScore: { $sum: '$totalScore' },
          totalLessons: { $sum: '$totalLessons' },
          overallAccuracy: { $avg: '$averageAccuracy' }
        }
      }
    ]);

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get analytics for a classroom
exports.getClassroomAnalytics = async (req, res) => {
  try {
    const { class: className, subject, timeframe } = req.query;
    
    // Calculate date based on timeframe
    const days = timeframe === 'week' ? 7 : 30;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    
    const analytics = await GameProgress.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      {
        $match: {
          'user.class': className,
          ...(subject && { subject }),
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$userId',
          username: { $first: '$user.username' },
          totalScore: { $sum: '$score' },
          lessonsCompleted: { $sum: 1 },
          averageAccuracy: { $avg: '$score' },
          lastActivity: { $max: '$createdAt' }
        }
      },
      { $sort: { totalScore: -1 } }
    ]);

    res.json({ success: true, analytics });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get performance data for a specific subject
exports.getSubjectPerformance = async (req, res) => {
  try {
    const { subject, class: studentClass } = req.query;
    
    const performance = await GameProgress.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      {
        $match: {
          subject: subject,
          ...(studentClass && { 'user.class': studentClass })
        }
      },
      {
        $group: {
          _id: '$topic',
          averageScore: { $avg: '$score' },
          totalAttempts: { $sum: 1 },
          totalStudents: { $addToSet: '$userId' },
          lowPerformers: {
            $sum: {
              $cond: [{ $lt: ['$score', 50] }, 1, 0]
            }
          },
          highPerformers: {
            $sum: {
              $cond: [{ $gt: ['$score', 80] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          topic: '$_id',
          averageScore: 1,
          totalAttempts: 1,
          totalStudents: { $size: '$totalStudents' },
          lowPerformers: 1,
          highPerformers: 1,
          performanceGap: { $subtract: ['$highPerformers', '$lowPerformers'] }
        }
      },
      { $sort: { averageScore: -1 } }
    ]);

    res.json({ success: true, performance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get attendance analytics
exports.getAttendanceAnalytics = async (req, res) => {
  try {
    const { class: studentClass, startDate, endDate } = req.query;
    
    const matchStage = {};
    if (studentClass) matchStage['student.class'] = studentClass;
    if (startDate && endDate) {
      matchStage.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const attendanceStats = await Attendance.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'studentId',
          foreignField: '_id',
          as: 'student'
        }
      },
      { $unwind: '$student' },
      { $match: matchStage },
      {
        $group: {
          _id: {
            class: '$student.class',
            date: '$date'
          },
          present: {
            $sum: {
              $cond: [{ $eq: ['$status', 'present'] }, 1, 0]
            }
          },
          absent: {
            $sum: {
              $cond: [{ $eq: ['$status', 'absent'] }, 1, 0]
            }
          },
          late: {
            $sum: {
              $cond: [{ $eq: ['$status', 'late'] }, 1, 0]
            }
          },
          totalStudents: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.class',
          attendanceRecords: {
            $push: {
              date: '$_id.date',
              present: '$present',
              absent: '$absent',
              late: '$late',
              attendanceRate: {
                $multiply: [
                  { $divide: ['$present', '$totalStudents'] },
                  100
                ]
              }
            }
          },
          averageAttendance: {
            $avg: {
              $multiply: [
                { $divide: ['$present', '$totalStudents'] },
                100
              ]
            }
          },
          totalPresent: { $sum: '$present' },
          totalAbsent: { $sum: '$absent' },
          totalLate: { $sum: '$late' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({ success: true, attendanceStats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};