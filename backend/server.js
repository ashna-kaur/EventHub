import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import connectDB from './src/config/mongodb.js';
// import { initSocketIO } from './src/socket/socketHandler.js';

const PORT = process.env.PORT || 3002;

// Connect to MongoDB
connectDB();

// Start HTTP server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Accessible at: http://localhost:${PORT}`);
  console.log(`📝 MongoDB URI: ${process.env.MONGO_URI}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
});

// Initialize Socket.IO
// initSocketIO(server);
console.log('🔌 Socket.IO initialized');

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});