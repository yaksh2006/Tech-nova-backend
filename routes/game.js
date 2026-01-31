const express = require('express');
const router = express.Router();

router.post('/progress', (req, res) => {
  res.json({ message: 'Game progress endpoint' });
});

module.exports = router;