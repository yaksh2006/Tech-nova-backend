const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  badgeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  nameOdia: { type: String },
  description: { type: String },
  descriptionOdia: { type: String },
  icon: { type: String },
  criteria: { 
    type: {
      subject: String,
      minScore: Number,
      lessonsCompleted: Number,
      minAccuracy: Number,
      consecutiveDays: Number
    },
    required: true
  },
  points: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Badge', badgeSchema);