const socketIO = require('socket.io');
const jwt = require('jsonwebtoken');

let io;
const userSocketMap = new Map(); // userId -> socket id

const initializeSocket = (server) => {
  io = socketIO(server, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true
    }
  });

  // Middleware to authenticate socket connection
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication required'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);
    userSocketMap.set(socket.userId, socket.id);

    // Join event chat room
    socket.on('join-event', (eventId) => {
      socket.join(`event-${eventId}`);
      console.log(`User ${socket.userId} joined event ${eventId}`);
    });

    // Leave event chat room
    socket.on('leave-event', (eventId) => {
      socket.leave(`event-${eventId}`);
      console.log(`User ${socket.userId} left event ${eventId}`);
    });

    // Send message in event chat
    socket.on('send-message', (data) => {
      const { eventId, messageId, content, senderName } = data;
      io.to(`event-${eventId}`).emit('message', {
        messageId,
        content,
        senderName,
        sender: socket.userId,
        timestamp: new Date()
      });
    });

    // User registered for event
    socket.on('user-registered', (data) => {
      const { eventId, eventTitle, userName } = data;
      io.to(`event-${eventId}`).emit('user-registered', {
        userName,
        message: `${userName} joined the event`,
        timestamp: new Date()
      });
    });

    // User cancelled registration
    socket.on('user-cancelled', (data) => {
      const { eventId, userName } = data;
      io.to(`event-${eventId}`).emit('user-cancelled', {
        userName,
        message: `${userName} left the event`,
        timestamp: new Date()
      });
    });

    // Send notification to specific user
    socket.on('send-notification', (data) => {
      const { recipientId, notification } = data;
      const recipientSocketId = userSocketMap.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('notification', notification);
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { eventId, userName } = data;
      socket.to(`event-${eventId}`).emit('user-typing', {
        userName,
        timestamp: new Date()
      });
    });

    socket.on('stop-typing', (data) => {
      const { eventId, userName } = data;
      socket.to(`event-${eventId}`).emit('user-stop-typing', { userName });
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
      userSocketMap.delete(socket.userId);
    });
  });

  return io;
};

const getSocket = () => io;

module.exports = {
  initializeSocket,
  getSocket
};
