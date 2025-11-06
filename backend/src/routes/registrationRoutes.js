import express from 'express';
import { registerToEvent, unregisterFromEvent, getRegisteredEvents } from '../controllers/registrationController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // All routes after this are protected

// Register for an event
router.post('/:id/register', registerToEvent);

// Unregister from an event
router.delete('/:id/unregister', unregisterFromEvent);

// Get all events a user is registered for
router.get('/my-events', getRegisteredEvents);

export default router;

