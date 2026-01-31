const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  subjects: [{
    subject: String,
    minutes: Number,
    activities: [String],
    offline: { type: Boolean, default: false }
  }],
  totalMinutes: { type: Number, default: 0 },
  syncStatus: { type: String, enum: ['pending', 'synced'], default: 'synced' }
}, { timestamps: true });

attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);