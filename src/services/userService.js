const User = require('../models/user');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

// Create a new user
exports.createUser = async (userData) => {
    const user = new User(userData);
    await user.save();
    return user;
};

// Find a user by email
exports.findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

// Compare passwords
exports.comparePasswords = async (candidatePassword, user) => {
    return await user.comparePassword(candidatePassword);
};

// Generate a JWT token
exports.generateToken = (userId) => {
    return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '1h' });
};

// Get user by ID
exports.getUserById = async (userId) => {
    return await User.findById(userId).select('-password');
};