// src/services/eventService.js
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import { AppError } from '../middlewares/errorHandler.js';

/**
 * Create a new event
 */
const createEvent = async (eventData) => {
  const event = await Event.create(eventData);
  return event;
};

/**
 * Get all events (with optional filters)
 */
const getAllEvents = async (filters = {}) => {
  const query = {};

  if (filters.category) query.category = filters.category;
  if (filters.location) query.location = { $regex: filters.location, $options: 'i' }; // Case-insensitive search
  if (filters.date) query.date = { $gte: new Date(filters.date) }; // Events on or after the specified date

  const events = await Event.find(query);
  return events;
};

/**
 * Get a single event by ID
 */
const getEventById = async (id) => {
  const event = await Event.findById(id).populate('creatorId'); // Populate creator details

  if (!event) throw new AppError('Event not found', 404);
  return event;
};

/**
 * Update an existing event
 */
const updateEvent = async (id, data, userId) => {
  const event = await Event.findById(id);
  if (!event) throw new AppError('Event not found', 404);
  if (event.creatorId.toString() !== userId.toString()) {
    throw new AppError('You are not authorized to update this event', 403);
  }
  const updatedEvent = await Event.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  return updatedEvent;
};

/**
 * Delete an event by ID
 */
const deleteEvent = async (id, userId) => {
  const event = await Event.findById(id);
  if (!event) throw new AppError('Event not found', 404);
  if (event.creatorId.toString() !== userId.toString()) {
    throw new AppError('You are not authorized to delete this event', 403);
  }
  await Event.findByIdAndDelete(id);
  return { message: 'Event deleted successfully' };
};

/**
 * Update an event's status (e.g., for admin approval)
 */
const updateEventStatus = async (id, status) => {
  if (!['pending', 'approved', 'rejected'].includes(status)) {
    throw new AppError('Invalid event status', 400);
  }
  const event = await Event.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });
  if (!event) throw new AppError('Event not found', 404);
  return event;
};

/**
 * Get events created by a specific user
 */
const getEventsByCreator = async (creatorId) => {
  const events = await Event.find({ creatorId });
  return events;
};

// ✅ Export all functions
export {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  updateEventStatus,
  getEventsByCreator,
};
