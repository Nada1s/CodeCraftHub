const app = require('./config/server');
const userRoutes = require('./routes/userRoutes');
const { PORT } = require('./config/env');

// Middleware
app.use('/api/users', userRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});