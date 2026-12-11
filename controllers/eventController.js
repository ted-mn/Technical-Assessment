const db = require('../data');

// Get all events
const getAllEvents = (req, res) => {
    res.status(200).json(db.events);
};

module.exports = {
    getAllEvents
};

// Get event by ID
const getEventById = (req, res) => {
    const eventId = Number(req.params.id);

    const event = db.events.find(event => event.id === eventId);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    res.status(200).json(event);
};

// Create a new event
const createEvent = (req, res) => {
    const newEvent = {
        id: db.events.length + 1,
        ...req.body
    };

    db.events.push(newEvent);

    res.status(201).json({
        message: 'Event created successfully',
        event: newEvent
    });
};

// Update an event
const updateEvent = (req, res) => {
    const eventId = Number(req.params.id);

    const event = db.events.find(event => event.id === eventId);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    Object.assign(event, req.body);

    res.status(200).json({
        message: 'Event updated successfully',
        event
    });
};

// Delete an event
const deleteEvent = (req, res) => {
    const eventId = Number(req.params.id);

    const eventIndex = db.events.findIndex(event => event.id === eventId);

    if (eventIndex === -1) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    const deletedEvent = db.events.splice(eventIndex, 1);

    res.status(200).json({
        message: 'Event deleted successfully',
        event: deletedEvent[0]
    });
};

module.exports = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
};



