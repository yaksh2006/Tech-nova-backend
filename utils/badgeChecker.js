const GameProgress = require('../models/GameProgress');
const Attendance = require('../models/Attendance');

async function checkBadgeCriteria(user, badge, userProgress, newProgress) {
  const { criteria } = badge;
  
  if (criteria.subject && newProgress.subject !== criteria.subject) {
    return false;
  }

  if (criteria.minScore && newProgress.score < criteria.minScore) {
    return false;
  }

  if (criteria.lessonsCompleted) {
    const lessonCount = userProgress.filter(p => p.subject === newProgress.subject).length;
    if (lessonCount + 1 < criteria.lessonsCompleted) {
      return false;
    }
  }

  if (criteria.minAccuracy) {
    const subjectProgress = userProgress.filter(p => p.subject === newProgress.subject);
    const averageAccuracy = subjectProgress.reduce((sum, p) => sum + p.score, 0) / subjectProgress.length;
    if (averageAccuracy < criteria.minAccuracy) {
      return false;
    }
  }

  if (criteria.consecutiveDays) {
    const recentAttendance = await Attendance.find({
      userId: user._id,
      date: { $gte: new Date(Date.now() - criteria.consecutiveDays * 24 * 60 * 60 * 1000) }
    }).sort({ date: -1 });

    if (recentAttendance.length < criteria.consecutiveDays) {
      return false;
    }
  }

  return true;
}

module.exports = { checkBadgeCriteria };