const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  contentId: { type: String, required: true, unique: true },
  class: { type: String, required: true },
  subject: { type: String, required: true },
  topic: { type: String, required: true },
  
  // NEW: Content type and metadata
  type: { 
    type: String, 
    enum: ['lesson', 'quiz', 'story', 'video', 'interactive'], 
    required: true,
    default: 'lesson'
  },
  duration: { type: Number }, // in minutes
  prerequisites: [{ type: String }], // contentIds that must be completed first
  unlockThreshold: { type: Number, default: 0 }, // points required to unlock
  difficulty: { 
    type: String, 
    enum: ['beginner', 'intermediate', 'advanced', 'easy', 'medium', 'hard'],
    default: 'medium'
  },
  
  // Existing fields
  tags: [String],
  learningOutcomes: [String],
  learningObjectives: [String], // NEW: Added learning objectives
  
  // Translations
  translations: {
    english: {
      question: { type: String, required: true },
      options: [{ type: String, required: true }],
      explanation: String,
      hints: [String]
    },
    odia: {
      question: { type: String, required: true },
      options: [{ type: String, required: true }],
      explanation: String,
      hints: [String]
    },
    hindi: {
      question: String,
      options: [String],
      explanation: String,
      hints: [String]
    },
    santali: {
      question: String,
      options: [String],
      explanation: String,
      hints: [String]
    }
  },
  
  correctAnswer: { type: Number, required: true, min: 0 },
  media: {
    image: String,
    audio: String,
    video: String
  },
  estimatedTime: { type: Number, default: 5 }, // in minutes
  points: { type: Number, default: 10 },
  
  // NEW: Content management fields
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
  version: { type: Number, default: 1 },
  parentContent: { type: mongoose.Schema.Types.ObjectId, ref: 'Content' } // for revisions
  
}, { timestamps: true });

// Indexes
contentSchema.index({ class: 1, subject: 1, topic: 1 });
contentSchema.index({ tags: 1 });
contentSchema.index({ type: 1 }); // NEW: Index for content type
contentSchema.index({ isActive: 1 }); // NEW: Index for active content

module.exports = mongoose.model('Content', contentSchema);