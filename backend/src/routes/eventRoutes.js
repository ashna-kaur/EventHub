import express from 'express';
import {
    createEvent,
    getPublicEvents,
    getEventById,
    updateEvent,
    deleteEvent,
    registerUserToEvent,
    unregisterFromEvent,
    getAdminEvents,
    getEventsByCreator
} from '../controllers/eventController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public access: Event catalog with filters (B. Public event list)
router.get('/', getPublicEvents);
router.get('/:id', getEventById);

// Protected: User base and Admin access
router.use(protect);

// Event creation (B. Event creation)
router.post('/', createEvent); 
router.get('/myevents', getEventsByCreator);

// Registration/Unregistration (B. Ability to register/unregister)
router.post('/:id/register', registerUserToEvent); 
router.post('/:id/unregister', unregisterFromEvent);

// Update/Delete (B. Ability to modify/delete)
router.route('/:id')
    .put(updateEvent)
    .delete(deleteEvent);

// Admin moderation endpoint (for approval/rejection)
router.get('/admin', restrictTo('admin'), getAdminEvents);

export default router;