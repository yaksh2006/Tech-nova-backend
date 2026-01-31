const socketIO = require('socket.io');

let io;

exports.init = (server) => {
  io = socketIO(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join user to their personal room
    socket.on('join-user', (userId) => {
      socket.join(`user-${userId}`);
      console.log(`User ${userId} joined room user-${userId}`);
    });

    // Join class/group rooms
    socket.on('join-class', (classId) => {
      socket.join(`class-${classId}`);
    });

    // Handle real-time progress updates
    socket.on('progress-update', (data) => {
      // Broadcast to teachers monitoring this student
      socket.to(`teacher-${data.teacherId}`).emit('student-progress', data);
    });

    // Live quiz/competition features
    socket.on('join-quiz', (quizId) => {
      socket.join(`quiz-${quizId}`);
    });

    socket.on('quiz-answer', (data) => {
      // Broadcast to quiz master
      socket.to(`quiz-${data.quizId}`).emit('new-answer', data);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  return io;
};

exports.getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};