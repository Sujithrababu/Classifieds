const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  
  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user
    }
  });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, location } = req.body;

    // Check if all fields are provided
    if (!name || !email || !password || !phone || !location) {
      return res.status(400).json({ 
        status: 'error',
        message: 'All fields are required' 
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ 
        status: 'error',
        message: 'User already exists with this email' 
      });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      phone,
      location
    });

    createSendToken(user, 201, res);
  } catch (error) {
    console.error('Registration error:', error);
    res.status(400).json({ 
      status: 'error',
      message: error.message 
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({ 
        status: 'error',
        message: 'Please provide email and password' 
      });
    }

    // Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({ 
        status: 'error',
        message: 'Incorrect email or password' 
      });
    }

    createSendToken(user, 200, res);
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({ 
      status: 'error',
      message: error.message 
    });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    // This would require authentication middleware
    // For now, return simple response
    res.status(200).json({
      status: 'success',
      message: 'User endpoint - implement authentication middleware'
    });
  } catch (error) {
    res.status(400).json({ 
      status: 'error',
      message: error.message 
    });
  }
});

module.exports = router;