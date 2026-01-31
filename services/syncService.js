const SyncQueue = require('../models/SyncQueue');
const GameProgress = require('../models/GameProgress');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

const resolveConflict = (localData, cloudData) => {
  // Smart conflict resolution
  if (localData.timestamp > cloudData.timestamp) {
    return { ...localData, merged: true };
  } else if (cloudData.timestamp > localData.timestamp) {
    return { ...cloudData, merged: true };
  }
  
  // If timestamps are equal, keep higher score
  if (localData.score > cloudData.score) {
    return { ...localData, merged: true };
  }
  
  return { ...cloudData, merged: true };
};

const processSyncQueue = async (userId) => {
  try {
    const pendingItems = await SyncQueue.find({
      userId,
      syncStatus: 'pending'
    }).limit(50);

    for (const item of pendingItems) {
      try {
        await SyncQueue.findByIdAndUpdate(item._id, { syncStatus: 'in-progress' });

        switch (item.action) {
          case 'progress':
            await processProgressSync(item);
            break;
          case 'attendance':
            await processAttendanceSync(item);
            break;
          case 'badge':
            await processBadgeSync(item);
            break;
        }

        await SyncQueue.findByIdAndUpdate(item._id, { 
          syncStatus: 'completed',
          lastError: null
        });
      } catch (error) {
        await SyncQueue.findByIdAndUpdate(item._id, {
          syncStatus: 'failed',
          lastError: error.message,
          $inc: { retryCount: 1 }
        });
      }
    }
  } catch (error) {
    console.error('Sync queue processing error:', error);
  }
};

const processProgressSync = async (queueItem) => {
  const { payload, userId } = queueItem;
  
  // Check for existing progress
  const existingProgress = await GameProgress.findOne({
    userId,
    levelId: payload.levelId,
    topic: payload.topic
  });

  if (existingProgress) {
    const resolvedData = resolveConflict(payload, existingProgress.toObject());
    await GameProgress.findByIdAndUpdate(existingProgress._id, resolvedData);
  } else {
    const newProgress = new GameProgress({ ...payload, userId });
    await newProgress.save();
  }
};

const processAttendanceSync = async (queueItem) => {
  const { payload, userId } = queueItem;
  
  const attendance = new Attendance({ ...payload, userId });
  await attendance.save();
};

const processBadgeSync = async (queueItem) => {
  const { payload, userId } = queueItem;
  await User.findByIdAndUpdate(userId, {
    $addToSet: { badges: payload.badgeId },
    $inc: { points: payload.points || 0 }
  });
};

module.exports = {
  resolveConflict,
  processSyncQueue,
  addToSyncQueue: async (userId, action, payload, deviceId = null) => {
    const queueItem = new SyncQueue({
      userId,
      action,
      payload,
      deviceId
    });
    await queueItem.save();
    return queueItem;
  }
};