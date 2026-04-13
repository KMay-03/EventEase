const Event = require('../models/Event');

// Browse all events with optional search filters
exports.getAllEvents = async (req, res) => {
  try {
    const { title, location, category, date } = req.query;
    let filter = {};

    if (title) filter.title = { $regex: title, $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      filter.eventDate = { $gte: start, $lt: end };
    }

    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.status(200).json({ count: events.length, events });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.status(200).json({ event });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create a new event (requires auth)
exports.createEvent = async (req, res) => {
  try {
    const { title, description, category, location, eventDate, attendeeLimit, requiresApproval, bannerImage, tags } = req.body;

    const event = await Event.create({
      title, description, category, location, eventDate,
      organizerId: req.user.id,
      attendeeLimit, requiresApproval, bannerImage, tags
    });

    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};