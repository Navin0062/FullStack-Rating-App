const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db'); // Import the database pool

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password, address } = req.body;

  // --- Form Validation (Add this later) ---
  // Here you should check:
  // - Name is 20-60 chars
  // - Email is valid
  // - Password is 8-16 chars with uppercase and special char
  // - Address is max 400 chars
  // If validation fails, return res.status(400).json({ message: 'Validation error' });

  try {
    // Check if user already exists
    const [existingUsers] = await db.query('SELECT email FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: 'Email already in use.' });
    }

    // Hash the password for security
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert new user into the database
    const sql = 'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)';
    // Note: Default role is 'user' as defined in the database schema.
    await db.query(sql, [name, email, hashedPassword, address, 'user']);

    res.status(201).json({ message: 'User registered successfully!' });

  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

module.exports = router;