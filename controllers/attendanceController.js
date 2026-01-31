const Attendance = require('../models/Attendance');
const User = require('../models/User');

exports.recordAttendance = async (req, res) => {
  try {
    const { userId, subjects, totalMinutes, offline } = req.body;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let attendance = await Attendance.findOne({
      userId,
      date: today
    });

    if (attendance) {
      attendance.subjects.push(...subjects);
      attendance.totalMinutes += totalMinutes;
      attendance.syncStatus = offline ? 'pending' : 'synced';
    } else {
      attendance = new Attendance({
        userId,
        date: today,
        subjects,
        totalMinutes,
        syncStatus: offline ? 'pending' : 'synced'
      });
    }

    await attendance.save();

    // Update user's total learning time
    await User.findByIdAndUpdate(userId, {
      $inc: { totalLearningMinutes: totalMinutes }
    });

    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentAttendance = async (req, res) => {
  try {
    const { userId, days = 30 } = req.query;
    
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    
    const attendance = await Attendance.find({
      userId,
      date: { $gte: startDate }
    }).sort({ date: -1 });

    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};