const Assignment = require('../models/Assignment');
const User = require('../models/User');
const Content = require('../models/Content');

exports.createAssignment = async (req, res) => {
  try {
    const { 
      title, titleOdia, description, descriptionOdia, 
      class: studentClass, subject, topics, contentIds,
      dueDate, maxPoints, difficulty, estimatedTime,
      instructions, instructionsOdia
    } = req.body;

    const teacherId = req.user._id; // Assuming user is authenticated

    // Generate unique assignment ID
    const assignmentId = `assign_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const assignment = new Assignment({
      assignmentId,
      title,
      titleOdia,
      description,
      descriptionOdia,
      teacherId,
      class: studentClass,
      subject,
      topics,
      contentIds,
      dueDate: new Date(dueDate),
      maxPoints,
      difficulty,
      estimatedTime,
      instructions,
      instructionsOdia
    });

    await assignment.save();

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      assignment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTeacherAssignments = async (req, res) => {
  try {
    const teacherId = req.user._id;
    const { class: studentClass, status } = req.query;

    const query = { teacherId };
    if (studentClass) query.class = studentClass;
    if (status === 'published') query.isPublished = true;
    if (status === 'draft') query.isPublished = false;

    const assignments = await Assignment.find(query)
      .sort({ dueDate: 1 })
      .populate('teacherId', 'username');

    res.json({ success: true, assignments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.publishAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const assignment = await Assignment.findOneAndUpdate(
      { assignmentId },
      { 
        isPublished: true,
        publishDate: new Date()
      },
      { new: true }
    );

    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    // Here you would notify students about the new assignment

    res.json({
      success: true,
      message: 'Assignment published successfully',
      assignment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentAssignments = async (req, res) => {
  try {
    const { class: studentClass } = req.query;
    const studentId = req.user._id;

    const assignments = await Assignment.find({
      class: studentClass,
      isPublished: true,
      dueDate: { $gte: new Date() }
    }).sort({ dueDate: 1 });

    // Add completion status for each assignment
    const assignmentsWithStatus = await Promise.all(
      assignments.map(async (assignment) => {
        // Check if student has completed this assignment
        // This would require a StudentAssignment model
        const isCompleted = false; // Placeholder
        const completionPercent = 0; // Placeholder

        return {
          ...assignment.toObject(),
          isCompleted,
          completionPercent
        };
      })
    );

    res.json({ success: true, assignments: assignmentsWithStatus });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};