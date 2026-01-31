const express = require('express');
const router = express.Router();
const { recordAttendance, getStudentAttendance } = require('../controllers/attendanceController');

router.post('/record', recordAttendance);
router.get('/student', getStudentAttendance);

module.exports = router;