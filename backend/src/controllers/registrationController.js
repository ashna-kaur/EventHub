import asyncHandler from 'express-async-handler';
import * as registrationService from '../services/registrationService.js';

// @desc    Register user to event
// @route   POST /api/registrations/:id/register
// @access  Private
const registerToEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user._id;

    const registration = await registrationService.registerUserToEvent(eventId, userId);
    res.status(201).json({ message: 'Successfully registered for the event', registration });
});

// @desc    Unregister user from event
// @route   DELETE /api/registrations/:id/unregister
// @access  Private
const unregisterFromEvent = asyncHandler(async (req, res) => {
    const eventId = req.params.id;
    const userId = req.user._id;

    await registrationService.unregisterFromEvent(eventId, userId);
    res.status(200).json({ message: 'Successfully unregistered from the event' });
});

// @desc    Get all events a user is registered for
// @route   GET /api/registrations/my-events
// @access  Private
const getRegisteredEvents = asyncHandler(async (req, res) => {
    const userId = req.user._id;
    const events = await registrationService.getRegisteredEventsForUser(userId);
    res.status(200).json(events);
});

export {
    registerToEvent,
    unregisterFromEvent,
    getRegisteredEvents
};
