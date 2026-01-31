const mongoose = require('mongoose');

const syncQueueSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { 
    type: String, 
    required: true,
    enum: ['progress', 'attendance', 'assignment', 'badge']
  },
  payload: { type: mongoose.Schema.Types.Mixed, required: true },
  timestamp: { type: Date, default: Date.now },
  deviceId: { type: String },
  syncStatus: { 
    type: String, 
    enum: ['pending', 'in-progress', 'completed', 'failed'],
    default: 'pending'
  },
  retryCount: { type: Number, default: 0 },
  lastError: { type: String }
}, { timestamps: true });

syncQueueSchema.index({ userId: 1, syncStatus: 1 });
syncQueueSchema.index({ timestamp: 1 });

module.exports = mongoose.model('SyncQueue', syncQueueSchema);