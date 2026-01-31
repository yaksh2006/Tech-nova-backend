const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  assignmentId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  titleOdia: { type: String },
  description: { type: String },
  descriptionOdia: { type: String },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  class: { type: String, required: true },
  subject: { type: String, required: true },
  topics: [String],
  contentIds: [String], // References to Content model
  dueDate: { type: Date, required: true },
  maxPoints: { type: Number, default: 100 },
  difficulty: { 
    type: String, 
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  estimatedTime: { type: Number }, // in minutes
  instructions: { type: String },
  instructionsOdia: { type: String },
  isPublished: { type: Boolean, default: false },
  publishDate: { type: Date }
}, { timestamps: true });

assignmentSchema.index({ teacherId: 1, class: 1 });
assignmentSchema.index({ dueDate: 1 });
assignmentSchema.index({ isPublished: 1 });

module.exports = mongoose.model('Assignment', assignmentSchema);