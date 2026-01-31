const mongoose = require('mongoose');

const gameProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  topic: { type: String, required: true },
  levelId: { type: String, required: true },
  score: { type: Number, default: 0 },
  badgesEarned: [{ type: String }],
  completed: { type: Boolean, default: false },
  timestamp: { type: Date, required: true },
  offlineId: { type: String, unique: true }
}, { timestamps: true });

module.exports = mongoose.model('GameProgress', gameProgressSchema);