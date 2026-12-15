require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Task routes
app.use('/api/tasks', require('./routes/taskRoutes'));

// Default route
app.get('/', (req, res) => {
  res.send('To Do REST API is running');
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: statusCode === 500
      ? 'Internal Server Error'
      : err.message
  });
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});