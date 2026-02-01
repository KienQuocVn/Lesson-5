const express = require('express');
const { errorHandler } = require('./middlewares/errorHandler');

// Import routes
const courseRoutes = require('./routes/courseRoutes');
const findRoutes = require('./routes/findRoutes');
const updateRoutes = require('./routes/updateRoutes');
const deleteRoutes = require('./routes/deleteRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/courses', courseRoutes);
app.use('/api/find', findRoutes);
app.use('/api/update', updateRoutes);
app.use('/api/delete', deleteRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    success: true,
    message: ' Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error Handler
app.use(errorHandler);

module.exports = app;