const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const router = express.Router();

// Validation helper functions
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidPassword = (password) => {
  return password.length >= 6;
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { full_name, email, phone, address, password } = req.body;
    
    // Detailed validation
    const errors = [];
    
    if (!full_name || full_name.trim().length < 2) {
      errors.push('Full name must be at least 2 characters');
    }
    
    if (!email) {
      errors.push('Email is required');
    } else if (!isValidEmail(email)) {
      errors.push('Please enter a valid email address');
    }
    
    if (!password) {
      errors.push('Password is required');
    } else if (!isValidPassword(password)) {
      errors.push('Password must be at least 6 characters');
    }
    
    if (errors.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Validation failed',
        errors 
      });
    }
    
    // Check database connection first
    const isConnected = await db.checkConnection();
    if (!isConnected) {
      return res.status(503).json({
        success: false,
        message: 'Database service unavailable. Please try again later.',
        error: process.env.NODE_ENV === 'development' ? 'Database not connected' : undefined
      });
    }
    
    // Check if user already exists
    const userExists = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );
    
    if (userExists.rows.length > 0) {
      return res.status(409).json({ 
        success: false,
        message: 'An account with this email already exists' 
      });
    }
    
    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);
    
    // Insert user into database
    const result = await db.query(
      `INSERT INTO users (full_name, email, phone, address, password_hash) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, full_name, email, phone, address, created_at`,
      [full_name.trim(), email.toLowerCase().trim(), phone || null, address || null, password_hash]
    );
    
    const newUser = result.rows[0];
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        full_name: newUser.full_name,
        email: newUser.email,
        phone: newUser.phone,
        address: newUser.address,
        created_at: newUser.created_at
      }
    });
    
  } catch (err) {
    console.error('❌ Registration error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Server error during registration. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Detailed validation
    const errors = [];
    
    if (!email) {
      errors.push('Email is required');
    } else if (!isValidEmail(email)) {
      errors.push('Please enter a valid email address');
    }
    
    if (!password) {
      errors.push('Password is required');
    }
    
    if (errors.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Validation failed',
        errors 
      });
    }
    
    // Check database connection first
    const isConnected = await db.checkConnection();
    if (!isConnected) {
      return res.status(503).json({
        success: false,
        message: 'Database service unavailable. Please try again later.',
        error: process.env.NODE_ENV === 'development' ? 'Database not connected' : undefined
      });
    }
    
    // Find user by email
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid email or password' 
      });
    }
    
    const user = result.rows[0];
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    
    if (!isMatch) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid email or password' 
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        full_name: user.full_name 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });
    
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Server error during login. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

module.exports = router;
