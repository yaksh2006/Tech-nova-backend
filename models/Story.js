const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  storyId: { type: String, required: true, unique: true },
  title: { 
    english: { type: String, required: true },
    hindi: { type: String },
    odia: { type: String }
  },
  description: {
    english: { type: String },
    hindi: { type: String },
    odia: { type: String }
  },
  level: { type: String, required: true }, // e.g., 'beginner', 'intermediate'
  category: { type: String, required: true }, // e.g., 'everyday', 'culture', 'history'
  duration: { type: Number, required: true }, // estimated minutes
  points: { type: Number, default: 20 },
  image: { type: String }, // cover image URL
  audio: { type: String }, // background audio URL
  
  // Story content with translations
  dialogues: [{
    character: { type: String, required: true },
    text: {
      english: { type: String, required: true },
      hindi: { type: String },
      odia: { type: String }
    },
    audio: { type: String }, // character audio URL
    image: { type: String } // character image URL
  }],
  
  // Comprehension questions
  questions: [{
    question: {
      english: { type: String, required: true },
      hindi: { type: String },
      odia: { type: String }
    },
    options: [{
      english: { type: String, required: true },
      hindi: { type: String },
      odia: { type: String }
    }],
    correctAnswer: { type: Number, required: true },
    explanation: {
      english: { type: String },
      hindi: { type: String },
      odia: { type: String }
    }
  }],
  
  // Progress tracking
  completionThreshold: { type: Number, default: 80 }, // % score needed to complete
  maxAttempts: { type: Number, default: 3 },
  
  // Metadata
  tags: [String],
  culturalNotes: [{
    title: { type: String },
    content: { type: String },
    language: { type: String }
  }],
  isActive: { type: Boolean, default: true },
  version: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Story', storySchema); 