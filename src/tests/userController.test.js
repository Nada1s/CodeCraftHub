const request = require('supertest');
const app = require('../app'); // Import your app
const User = require('../models/user');

describe('User Management', () => {
    beforeAll(async () => {
        await User.deleteMany(); // Clear the database before tests
    });
    test('User registration', async () => {
        const res = await request(app)
            .post('/register')
            .send({ username: 'testuser', email: 'test@example.com', password: 'Password123' });
        expect(res.statusCode).toEqual(201);
        expect(res.body.message).toBe('User registered successfully.');
    });

    test('User login', async () => {
        const res = await request(app)
        .post('/login')
        .send({ email: 'test@example.com', password: 'Password123' });
    expect(res.statusCode).toEqual(200);
    expect(res.body.token).toBeDefined();
});

// Additional tests can be added here
});