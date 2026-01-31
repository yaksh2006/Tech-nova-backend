const express = require('express');
const router = express.Router();
const { getContent, getTopics } = require('../controllers/contentController');

router.get('/:class/:subject', getContent);
router.get('/topics/:class', getTopics);

module.exports = router;