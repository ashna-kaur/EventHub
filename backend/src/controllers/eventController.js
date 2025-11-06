// src/controllers/eventController.js
import asyncHandler from 'express-async-handler';
import * as eventService from '../services/eventService.js';
import * as registrationService from '../services/registrationService.js';
import Event from '../models/Event.js';

// @desc    Create a new event
// @route   POST /api/events
// @access  Private (User must be logged in, role 'basic' or 'admin' )
const createEvent = asyncHandler(async (req, res) => {
    // The user ID comes from the 'protect' middleware
    const creatorId = req.user._id; 
    
    try {
        const event = await eventService.createNewEvent(req.body, creatorId);
        // 201 Created success status
        res.status(201).json({
            message: 'Event created successfully and is pending admin approval.',
            event
        });
    } catch (error) {
        // Errors from the service layer are propagated here
        res.status(400); 
        throw new Error(error.message);
    }
});

// @desc    Get public list of approved events, with filtering
// @route   GET /api/events
// @access  Public (No authentication needed )
const getPublicEvents = asyncHandler(async (req, res) => {
    // Extract filters from query parameters (category, date, location) 
    const { category, date, location } = req.query; 

    // Build the query object
    const query = { status: 'approved' }; 
    if (category) query.category = category;
    if (location) query.location = new RegExp(location, 'i'); // Case-insensitive search
    if (date) query.date = { $gte: new Date(date) }; // Events on or after that date

    const events = await Event.find(query).select('-__v').sort('date');

    res.status(200).json(events);
});

const getEventById = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    try {
        const event = await eventService.getEventById(eventId);
        if (!event) {
            res.status(404);
            throw new Error('Event not found');
        }
        res.status(200).json(event);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
 const getEventsByCreator = asyncHandler(async (req, res) => {
    const creatorId = req.user._id;
    try {
        const events = await eventService.getEventsByCreator(creatorId);
        res.status(200).json(events);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
 const updateEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const updateData = req.body;
    const userId = req.user._id;
    try {
        const updatedEvent = await eventService.updateEvent(eventId, updateData, userId);
        if (!updatedEvent) {
            res.status(404);
            throw new Error('Event not found');
        }
        res.status(200).json(updatedEvent);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
const deleteEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user._id;
    try {
        const deletedEvent = await eventService.deleteEvent(eventId, userId);
        if (!deletedEvent) {
            res.status(404);
            throw new Error('Event not found');
        }
        res.status(200).json({
            message: 'Event deleted successfully',
            deletedEvent
        });
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
const getEventRegistrations = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    try {
        const registrations = await eventService.getEventRegistrations(eventId);
        res.status(200).json(registrations);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});
const registerUserToEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user._id;
    try {
        const registration = await registrationService.registerUserToEvent(eventId, userId);
        res.status(200).json(registration);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

const unregisterFromEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user._id;
    try {
        const unregistration = await registrationService.unregisterFromEvent(eventId, userId);
        res.status(200).json(unregistration);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

const getAdminEvents = asyncHandler(async (req, res) => {
    try {
        const events = await eventService.getAdminEvents();
        res.status(200).json(events);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

export {
    createEvent,
    getPublicEvents,
    getEventById,
    getEventsByCreator,
    updateEvent,
    deleteEvent,
    getEventRegistrations,
    registerUserToEvent,
    unregisterFromEvent,
    getAdminEvents,
};