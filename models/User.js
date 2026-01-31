const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  phone: { type: String },
  role: { type: String, required: true, default: 'student' },
  school: { type: String },
  district: { type: String },
  class: { type: String },
  lastSynced: { type: Date },
  deviceId: { type: String }
});

module.exports = mongoose.model('User', userSchema);