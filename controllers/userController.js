const db = require('../data');

// Get all users
const getAllUsers = (req, res) => {
    res.status(200).json(db.users);
};

// Get user by ID
const getUserById = (req, res) => {
    const userId = Number(req.params.id);

    const user = db.users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.status(200).json(user);
};

// Create a new user
const createUser = (req, res) => {
    const newUser = {
        id: db.users.length + 1,
        ...req.body
    };

    db.users.push(newUser);

    res.status(201).json({
        message: 'User created successfully',
        user: newUser
    });
};

// Update a user
const updateUser = (req, res) => {
    const userId = Number(req.params.id);

    const user = db.users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    Object.assign(user, req.body);

    res.status(200).json({
        message: 'User updated successfully',
        user
    });
};

// Delete a user
const deleteUser = (req, res) => {
    const userId = Number(req.params.id);

    const userIndex = db.users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const deletedUser = db.users.splice(userIndex, 1);

    res.status(200).json({
        message: 'User deleted successfully',
        user: deletedUser[0]
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};