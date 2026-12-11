const db = require('../data');

// Get all tickets
const getAllTickets = (req, res) => {
    res.status(200).json(db.tickets);
};

// Get ticket by ID
const getTicketById = (req, res) => {
    const ticketId = Number(req.params.id);

    const ticket = db.tickets.find(ticket => ticket.id === ticketId);

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    res.status(200).json(ticket);
};

// Create a new ticket
const createTicket = (req, res) => {
    const { userId, eventId, quantity } = req.body;

    // Check if user exists
    const user = db.users.find(
        user => user.id === Number(userId)
    );

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Check if event exists
    const event = db.events.find(
        event => event.id === Number(eventId)
    );

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Validate ticket quantity
    const ticketQuantity = Number(quantity);

    if (!Number.isInteger(ticketQuantity) || ticketQuantity <= 0) {
        return res.status(400).json({
            message: 'Quantity must be a positive whole number'
        });
    }

    const status = req.body.status || 'booked';

    // Count existing booked tickets for this event
    const bookedTickets = db.tickets
        .filter(ticket =>
            ticket.eventId === Number(eventId) &&
            ticket.status === 'booked'
        )
        .reduce((total, ticket) => total + Number(ticket.quantity), 0);

    // Check event capacity
    if (
        status === 'booked' &&
        bookedTickets + ticketQuantity > event.capacity
    ) {
        return res.status(400).json({
            message: 'Event capacity exceeded'
        });
    }

    // Create ticket
    const newTicket = {
        ...req.body,
        id: db.tickets.length + 1,
        quantity: ticketQuantity,
        status
    };

    db.tickets.push(newTicket);

    res.status(201).json({
        message: 'Ticket created successfully',
        ticket: newTicket
    });
};

// Update a ticket
const updateTicket = (req, res) => {
    const ticketId = Number(req.params.id);

    const ticket = db.tickets.find(
        ticket => ticket.id === ticketId
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const { userId, eventId, quantity, status } = req.body;

    // Determine the updated values
    const updatedUserId = userId !== undefined
        ? Number(userId)
        : ticket.userId;

    const updatedEventId = eventId !== undefined
        ? Number(eventId)
        : ticket.eventId;

    const updatedQuantity = quantity !== undefined
        ? Number(quantity)
        : Number(ticket.quantity);

    const updatedStatus = status !== undefined
        ? status
        : ticket.status;

    // Check if user exists
    const user = db.users.find(
        user => user.id === updatedUserId
    );

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Check if event exists
    const event = db.events.find(
        event => event.id === updatedEventId
    );

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Validate quantity
    if (!Number.isInteger(updatedQuantity) || updatedQuantity <= 0) {
        return res.status(400).json({
            message: 'Quantity must be a positive whole number'
        });
    }

    // Calculate booked tickets, excluding the ticket being updated
    const bookedTickets = db.tickets
        .filter(existingTicket =>
            existingTicket.eventId === updatedEventId &&
            existingTicket.status === 'booked' &&
            existingTicket.id !== ticketId
        )
        .reduce(
            (total, existingTicket) =>
                total + Number(existingTicket.quantity),
            0
        );

    // Check capacity
    if (
        updatedStatus === 'booked' &&
        bookedTickets + updatedQuantity > event.capacity
    ) {
        return res.status(400).json({
            message: 'Event capacity exceeded'
        });
    }

    // Apply updates
    Object.assign(ticket, {
        ...req.body,
        userId: updatedUserId,
        eventId: updatedEventId,
        quantity: updatedQuantity,
        status: updatedStatus
    });

    res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
    });
};

// Delete a ticket
const deleteTicket = (req, res) => {
    const ticketId = Number(req.params.id);

    const ticketIndex = db.tickets.findIndex(
        ticket => ticket.id === ticketId
    );

    if (ticketIndex === -1) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const deletedTicket = db.tickets.splice(ticketIndex, 1);

    res.status(200).json({
        message: 'Ticket deleted successfully',
        ticket: deletedTicket[0]
    });
};

module.exports = {
    getAllTickets,
    getTicketById,
    createTicket,
    updateTicket,
    deleteTicket
};