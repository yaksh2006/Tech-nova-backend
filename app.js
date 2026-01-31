require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const connectDB = require('./config/dbConnection');



connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// Initialize Socket.IO (if you want to use it)
let io;
try {
  const { init } = require('./services/socketService');
  io = init(server);
  
  // Add middleware to attach io to requests
  app.use((req, res, next) => {
    req.io = io;
    next();
  });
  
  console.log('Socket.IO initialized successfully');
} catch (error) {
  console.log('Socket.IO not available, running in API-only mode');
}

// Your routes
app.use('/api', require('./routes/api'));

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Gamified Learning Backend!' });
});

// Add error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
  });
});

// Handle 404 for API routes - use a parameter instead of wildcard
app.use('/api/:any', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Handle 404 for all other routes - use a parameter instead of wildcard
app.use('/:any', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});