import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

// Initialize Socket.io connection with authentication token
export const initializeSocket = (token) => {
  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: {
      token
    },
    reconnectionDelay: 1000,
    reconnection: true,
    reconnectionAttempts: 10,
    transports: ['websocket']
  });

  socket.on('connect', () => {
    console.log('Socket connected');
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });

  socket.on('connect_error', (error) => {
    console.error('Connection error:', error);
  });

  return socket;
};

// Get current socket instance
export const getSocket = () => socket;

// Disconnect socket from server
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Join Event Chat - Subscribe to event notifications
export const joinEventChat = (eventId) => {
  if (socket?.connected) {
    socket.emit('join-event', eventId);
  }
};

// Leave Event Chat - Unsubscribe from event notifications
export const leaveEventChat = (eventId) => {
  if (socket?.connected) {
    socket.emit('leave-event', eventId);
  }
};

// Send Chat Message to Event Room
export const sendChatMessage = (eventId, message) => {
  if (socket?.connected) {
    socket.emit('send-message', {
      eventId,
      ...message
    });
  }
};

export const notifyUserRegistered = (eventId, userName, eventTitle) => {
  if (socket?.connected) {
    socket.emit('user-registered', { eventId, userName, eventTitle });
  }
};

// Notify that User Cancelled Event Registration
export const notifyUserCancelled = (eventId, userName) => {
  if (socket?.connected) {
    socket.emit('user-cancelled', { eventId, userName });
  }
};

// Socket Event Listeners - Receive Chat Messages
export const onChatMessage = (callback) => {
  if (socket) {
    socket.on('message', callback);
  }
};

// Listen for User Registration Events
export const onUserRegistered = (callback) => {
  if (socket) {
    socket.on('user-registered', callback);
  }
};

// Listen for User Cancellation Events
export const onUserCancelled = (callback) => {
  if (socket) {
    socket.on('user-cancelled', callback);
  }
};

// Listen for User Typing Indicator
export const onUserTyping = (callback) => {
  if (socket) {
    socket.on('user-typing', callback);
  }
};

// Listen for User Stop Typing Indicator
export const onUserStopTyping = (callback) => {
  if (socket) {
    socket.on('user-stop-typing', callback);
  }
};

// Listen for Notifications
export const onNotification = (callback) => {
  if (socket) {
    socket.on('notification', callback);
  }
};

// Remove Event Listeners - Chat Message Listener
export const offChatMessage = () => {
  if (socket) socket.off('message');
};

// Remove User Registered Listener
export const offUserRegistered = () => {
  if (socket) socket.off('user-registered');
};

// Remove User Cancelled Listener
export const offUserCancelled = () => {
  if (socket) socket.off('user-cancelled');
};
