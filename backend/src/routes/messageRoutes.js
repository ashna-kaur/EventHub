const express = require('express');
const { auth } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/errorHandler');
const messageController = require('../controllers/messageController');

const router = express.Router();

// Get messages for event
router.get('/event/:eventId', auth, messageController.getEventMessages);

// Send message
router.post('/event/:eventId', auth, messageController.sendMessage);

// Edit message
router.put('/:messageId', auth, messageController.editMessage);

// Delete message
router.delete('/:messageId', auth, messageController.deleteMessage);

module.exports = router;
