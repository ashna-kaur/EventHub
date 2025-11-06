import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import { AppError } from '../middlewares/errorHandler.js';
import { notifyRealTime } from '../socket/socketHandler.js';

/**
 * Register a user for an event
 */
const registerUserToEvent = async (eventId, userId) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new AppError('Event not found', 404);
  }

  const existingRegistration = await Registration.findOne({ event: eventId, user: userId });
  if (existingRegistration) {
    throw new AppError('User already registered for this event', 400);
  }

  const registration = await Registration.create({ event: eventId, user: userId });

  // Send real-time notification
  sendRealtimeNotification(event.creatorId.toString(), 'registration', {
    eventId: event._id,
    eventName: event.title,
    userId: userId,
    message: `New registration for your event ${event.title}`,
  });

  return registration;
};

/**
 * Unregister a user from an event
 */
const unregisterFromEvent = async (eventId, userId) => {
  const registration = await Registration.findOneAndDelete({ event: eventId, user: userId });
  if (!registration) {
    throw new AppError('Registration not found', 404);
  }

  // Optionally send a notification for unregistration as well
  const event = await Event.findById(eventId);
  if (event) {
    sendRealtimeNotification(event.creatorId.toString(), 'unregistration', {
      eventId: event._id,
      eventName: event.title,
      userId: userId,
      message: `User unregistered from your event ${event.title}`,
    });
  }

  return { message: 'Unregistered successfully' };
};

/**
 * Get all events a user is registered for
 */
const getRegisteredEventsForUser = async (userId) => {
  const registrations = await Registration.find({ user: userId }).populate('event');
  return registrations.map(reg => reg.event);
};

export {
  registerUserToEvent,
  unregisterFromEvent,
  getRegisteredEventsForUser,
};