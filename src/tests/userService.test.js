const userService = require('../services/userService');
const User = require('../models/User');
const mongoose = require('mongoose');

describe('User Service', () => {
    beforeAll(async () => {
        // Connect to MongoDB for testing
        await mongoose.connect('mongodb://localhost:27017/user_management_test', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
             });
    });

    afterAll(async () => {
        await User.deleteMany(); // Clear the database after tests
        await mongoose.connection.close(); // Close the connection
    });

    test('should create a new user', async () => {
        const userData = {
             username: 'testuser',
            email: 'test@example.com',
            password: 'Password123',
        };
        const user = await userService.createUser(userData);
        expect(user).toHaveProperty('_id');
        expect(user.username).toBe(userData.username);
    });

    test('should find a user by email', async () => {
         const user = await userService.findUserByEmail('test@example.com');
        expect(user).toBeDefined();
        expect(user.email).toBe('test@example.com');
    });

    test('should compare passwords correctly', async () => {
        const user = await userService.findUserByEmail('test@example.com');
        const isMatch = await userService.comparePasswords('Password123', user);
        expect(isMatch).toBe(true);
    });
    test('should generate a JWT token', async () => {
        const user = await userService.findUserByEmail('test@example.com');
        const token = userService.generateToken(user._id);
        expect(token).toBeDefined();
    });
  test('should get user by ID', async () => {
        const user = await userService.findUserByEmail('test@example.com');
        const foundUser = await userService.getUserById(user._id);
        expect(foundUser).toBeDefined();
        expect(foundUser.email).toBe('test@example.com');
    });
});