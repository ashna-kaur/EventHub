const express = require('express');
const { body } = require('express-validator');
const { auth, adminOnly } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/errorHandler');
const eventController = require('../controllers/eventController');

const router = express.Router();

// Public routes
router.get('/', eventController.getAllEvents);
router.get('/:id', eventController.getEventById);

// Protected routes
router.post('/', auth, [
  body('title').trim().isLength({ min: 5 }),
  body('description').trim().isLength({ min: 20 }),
  body('capacity').isInt({ min: 1 }),
  body('startDate').isISO8601(),
  body('endDate').isISO8601(),
  handleValidationErrors
], eventController.createEvent);

router.get('/user/created', auth, eventController.getUserEvents);
router.get('/user/registered', auth, eventController.getUserRegisteredEvents);

router.put('/:id', auth, eventController.updateEvent);
router.delete('/:id', auth, eventController.deleteEvent);

// Registration routes
router.post('/:eventId/register', auth, eventController.registerForEvent);
router.post('/:eventId/cancel-registration', auth, eventController.cancelRegistration);

// Admin routes
router.patch('/:eventId/approve', auth, adminOnly, eventController.approveEvent);
router.patch('/:eventId/reject', auth, adminOnly, eventController.rejectEvent);

module.exports = router;
