// C. Socket.IO setup for real-time features [cite: 39]

import { Server } from "socket.io";
import Message from '../models/Message.js'; // Import the Message model

let io;
export const initSocketIO = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL || "*",
            methods: ["GET", "POST"]
        },
        path: '/socket.io/' // Add this line
    });

    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id}`);

        // Handle user joining an event chat room
        socket.on('joinEventChat', (eventId) => {
            socket.join(eventId);
            console.log(`${socket.id} joined chat room: ${eventId}`);
        });

        // Handle incoming messages
        socket.on('sendMessage', async (data) => {
            // data: { eventId, userId, message }
            try {
                const newMessage = await Message.create({
                    user: data.userId,
                    eventId: data.eventId,
                    content: data.message,
                });
                // Broadcast the message to all users in the specific event room
                io.to(data.eventId).emit('receiveMessage', newMessage);
            } catch (error) {
                console.error('Error saving message:', error);
            }
        });

        // Optional: Admin joining a global alert room
        socket.on('adminConnect', () => {
             socket.join('admin-alerts');
        });

        socket.on('disconnect', () => {
            console.log(`Socket disconnected: ${socket.id}`);
        });
    });

    return io;
};

// C. Utility function to send real-time notifications from any part of the application
export const notifyRealTime = (targetUserId, type, payload) => {
    if (!io) {
        console.error('Socket.IO not initialized.');
        return;
    }

    // Determine the room to send the notification to
    // For user-specific notifications, the room can be the userId
    const room = targetUserId;

    // Customize notification payload based on type
    let notificationPayload = { type, payload };

    switch (type) {
        case 'registration':
            // Notifies event participants/creator about a new registration
            io.to(room).emit('eventUpdate', notificationPayload);
            // Also notify admins
            io.to('admin-alerts').emit('newAlert', notificationPayload);
            break;
        case 'unregistration':
            // Notifies event participants/creator about an unregistration
            io.to(room).emit('eventUpdate', notificationPayload);
            // Also notify admins
            io.to('admin-alerts').emit('newAlert', notificationPayload);
            break;
                case 'reportCreated':
            // Notifies admins about a new report
            io.to('admin-alerts').emit('newAlert', notificationPayload);
            break;
        // Add other notification types here...
        default:
            console.warn(`Unknown notification type: ${type}`);
            break;
    }
};