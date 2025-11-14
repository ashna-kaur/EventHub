const Message = require('../models/Message');
const Event = require('../models/Event');

// Get messages for event
exports.getEventMessages = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is registered for event or is admin/creator
    const isParticipant = event.registrations.includes(req.userId) || 
                         event.creator.toString() === req.userId ||
                         req.user.role === 'admin';

    if (!isParticipant) {
      return res.status(403).json({ message: 'Not authorized to view messages' });
    }

    const skip = (page - 1) * limit;
    const messages = await Message.find({ event: eventId })
      .populate('sender', 'username firstName lastName avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Message.countDocuments({ event: eventId });

    res.json({
      messages: messages.reverse(),
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching messages', error: err.message });
  }
};

// Send message to event chat
exports.sendMessage = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { content } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is registered for event or is admin/creator
    const isParticipant = event.registrations.includes(req.userId) || 
                         event.creator.toString() === req.userId ||
                         req.user.role === 'admin';

    if (!isParticipant) {
      return res.status(403).json({ message: 'Not authorized to send messages' });
    }

    const message = new Message({
      event: eventId,
      sender: req.userId,
      content,
      image: req.body.image || null
    });

    await message.save();
    await message.populate('sender', 'username firstName lastName avatar');

    res.status(201).json({
      message: 'Message sent successfully',
      data: message
    });
  } catch (err) {
    res.status(500).json({ message: 'Error sending message', error: err.message });
  }
};

// Edit message
exports.editMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { content } = req.body;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.sender.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to edit this message' });
    }

    message.content = content;
    message.isEdited = true;
    message.editedAt = new Date();
    await message.save();

    await message.populate('sender', 'username firstName lastName avatar');

    res.json({
      message: 'Message updated successfully',
      data: message
    });
  } catch (err) {
    res.status(500).json({ message: 'Error editing message', error: err.message });
  }
};

// Delete message
exports.deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.sender.toString() !== req.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this message' });
    }

    await Message.findByIdAndDelete(messageId);
    res.json({ message: 'Message deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting message', error: err.message });
  }
};
