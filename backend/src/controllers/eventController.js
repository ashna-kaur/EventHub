const Event = require('../models/Event');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Create event
exports.createEvent = async (req, res) => {
  try {
    const { title, description, category, startDate, endDate, location, capacity, tags } = req.body;

    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({ message: 'End date must be after start date' });
    }

    const event = new Event({
      title,
      description,
      category,
      startDate,
      endDate,
      location,
      capacity,
      tags,
      creator: req.userId,
      image: req.body.image || null
    });

    await event.save();
    await event.populate('creator', 'username email firstName lastName avatar');

    res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error creating event', error: err.message });
  }
};

// Get all events with filters
exports.getAllEvents = async (req, res) => {
  try {
    const { category, city, startDate, search, page = 1, limit = 10, sortBy = 'createdAt' } = req.query;
    const filter = { isApproved: true, isPublic: true };

    if (category) filter.category = category;
    if (city) filter['location.city'] = city;
    if (startDate) filter.startDate = { $gte: new Date(startDate) };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const events = await Event.find(filter)
      .populate('creator', 'username email firstName lastName avatar')
      .sort(sortBy === 'popularity' ? { registrationCount: -1 } : { [sortBy]: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Event.countDocuments(filter);

    res.json({
      events,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching events', error: err.message });
  }
};

// Get event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('creator', 'username email firstName lastName avatar')
      .populate('registrations', 'username email firstName lastName avatar');

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching event', error: err.message });
  }
};

// Get user's events (created)
exports.getUserEvents = async (req, res) => {
  try {
    const userId = req.userId;
    const events = await Event.find({ creator: userId })
      .populate('creator', 'username email firstName lastName avatar');

    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching events', error: err.message });
  }
};

// Get user's registered events
exports.getUserRegisteredEvents = async (req, res) => {
  try {
    const userId = req.userId;
    const events = await Event.find({ registrations: userId })
      .populate('creator', 'username email firstName lastName avatar');

    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching events', error: err.message });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, startDate, endDate, location, capacity, tags } = req.body;

    let event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is creator
    if (event.creator.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    if (title) event.title = title;
    if (description) event.description = description;
    if (category) event.category = category;
    if (startDate) event.startDate = startDate;
    if (endDate) event.endDate = endDate;
    if (location) event.location = location;
    if (capacity) event.capacity = capacity;
    if (tags) event.tags = tags;
    if (req.body.image) event.image = req.body.image;

    await event.save();
    await event.populate('creator', 'username email firstName lastName avatar');

    res.json({
      message: 'Event updated successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error updating event', error: err.message });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.creator.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await Event.findByIdAndDelete(id);
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting event', error: err.message });
  }
};

// Register for event
exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.userId;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.registrations.includes(userId)) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    if (event.registrationCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    event.registrations.push(userId);
    event.registrationCount = event.registrations.length;
    await event.save();

    // Create notification for event creator
    await Notification.create({
      recipient: event.creator,
      actor: userId,
      type: 'registration',
      event: eventId,
      message: `A user registered for your event: ${event.title}`
    });

    res.json({
      message: 'Registered successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error registering for event', error: err.message });
  }
};

// Cancel registration
exports.cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.userId;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (!event.registrations.includes(userId)) {
      return res.status(400).json({ message: 'Not registered for this event' });
    }

    event.registrations = event.registrations.filter(id => id.toString() !== userId);
    event.registrationCount = event.registrations.length;
    await event.save();

    // Create notification for event creator
    await Notification.create({
      recipient: event.creator,
      actor: userId,
      type: 'cancellation',
      event: eventId,
      message: `A user cancelled registration for your event: ${event.title}`
    });

    res.json({
      message: 'Cancelled registration successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error cancelling registration', error: err.message });
  }
};

// Approve event (admin only)
exports.approveEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    event.isApproved = true;
    await event.save();

    // Notify creator
    await Notification.create({
      recipient: event.creator,
      type: 'event_approved',
      event: eventId,
      message: `Your event "${event.title}" has been approved`
    });

    res.json({
      message: 'Event approved successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error approving event', error: err.message });
  }
};

// Reject event (admin only)
exports.rejectEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { reason } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Notify creator
    await Notification.create({
      recipient: event.creator,
      type: 'event_rejected',
      event: eventId,
      message: `Your event "${event.title}" has been rejected. Reason: ${reason}`
    });

    await Event.findByIdAndDelete(eventId);
    res.json({ message: 'Event rejected and deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error rejecting event', error: err.message });
  }
};
