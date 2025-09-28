const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import the database connection and test it
const db = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // This allows your app to accept JSON data

// API Routes
app.use('/api/auth', authRoutes); // All routes in authRoutes will be prefixed with /api/auth

app.get('/', (req, res) => {
  res.send('Backend Server is Running! 👋');
});

app.listen(PORT, () => {
  console.log(`Server is live on http://localhost:${PORT}`);
});