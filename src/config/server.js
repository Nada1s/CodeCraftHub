const express = require('express');
const connectDB = require('./db');

const app = express();

// Middleware
app.use(express.json());

// Connect to the database
connectDB();

module.exports = app;