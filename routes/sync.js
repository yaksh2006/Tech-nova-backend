const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  // Handle sync logic here
  console.log('Sync data received:', req.body);
  
  res.json({ 
    success: true, 
    message: 'Data synced successfully',
    receivedData: req.body
  });
});

module.exports = router;