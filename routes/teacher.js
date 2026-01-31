const express = require('express');
const router = express.Router();
const { getClassProgress, assignContent } = require('../controllers/teacherController');

router.get('/progress/:class', getClassProgress);
router.post('/assign', assignContent);

module.exports = router;