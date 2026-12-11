const express = require('express');

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Import event routes
const eventRoutes = require('./routes/eventRoutes');
const userRoutes = require('./routes/userRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

// Homepage 
app.get('/', (req, res) => {
    res.send('Welcome to Event Ticketing System API!');
});

// Use event route
app.use('/api/events', eventRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tickets', ticketRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
