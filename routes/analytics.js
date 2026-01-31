const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Learning gaps analysis
router.get('/learning-gaps', analyticsController.getLearningGaps);

// Class analytics
router.get('/class/:class', analyticsController.getClassAnalytics);

// District analytics
router.get('/district/:district', analyticsController.getDistrictAnalytics);

// Student progress tracking - FIXED: Use two separate routes
router.get('/student-progress/:studentId', analyticsController.getStudentProgress);
router.get('/student-progress/:studentId/:days', analyticsController.getStudentProgress);

// Classroom analytics
router.get('/classroom', analyticsController.getClassroomAnalytics);

// Subject performance
router.get('/subject-performance', analyticsController.getSubjectPerformance);

// Attendance analytics
router.get('/attendance', analyticsController.getAttendanceAnalytics);

module.exports = router;