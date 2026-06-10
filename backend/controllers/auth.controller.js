const jwt = require('jsonwebtoken');
const { User } = require('../models');
const crypto = require('crypto');

// Store one-time tokens (in production, use Redis)
const oneTimeTokens = new Map();

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

const generateOneTimeToken = (userId) => {
  const token = crypto.randomBytes(32).toString('hex');
  oneTimeTokens.set(token, {
    userId,
    expires: Date.now() + (5 * 60 * 1000) // 5 minutes
  });
  return token;
};

exports.register = async (req, res) => {
  try {
    console.log('📝 Register request received:', { 
      body: req.body,
      headers: req.headers 
    });

    const { name, email, phone, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      console.log('❌ Email already registered:', email);
      return res.status(400).json({ 
        success: false,
        error: 'Email already registered' 
      });
    }

    // Create new user
    console.log('✅ Creating new user:', { name, email, phone });
    const user = await User.create({
      name,
      email,
      phone,
      password
    });

    console.log('✅ User created successfully:', user.id);

    const token = generateToken(user.id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user
    });
  } catch (error) {
    console.error('❌ Register error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Registration failed',
      details: error.message 
    });
  }
};

exports.login = async (req, res) => {
  try {
    console.log('🔐 Login request received:', { 
      email: req.body.email,
      headers: req.headers 
    });

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    // Check password
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      console.log('❌ Invalid password for:', email);
      return res.status(401).json({ 
        success: false,
        error: 'Invalid credentials' 
      });
    }

    // Check if user is active
    if (!user.isActive) {
      console.log('❌ Account deactivated:', email);
      return res.status(403).json({ 
        success: false,
        error: 'Account is deactivated' 
      });
    }

    console.log('✅ Login successful:', email);

    const token = generateToken(user.id);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Login failed',
      details: error.message 
    });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.userId);

    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const newToken = generateToken(user.id);

    res.json({
      message: 'Token refreshed',
      token: newToken,
      user
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// Forgot Password - Generate reset token
exports.forgotPassword = async (req, res) => {
  try {
    console.log('🔑 Forgot password request:', req.body.email);
    
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ 
        success: false,
        error: 'Email is required' 
      });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      // Don't reveal if email exists or not for security
      return res.json({
        success: true,
        message: 'If the email exists, a reset link has been sent'
      });
    }

    // Generate reset token (valid for 1 hour)
    const resetToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // In production, send email with reset link
    // For now, we'll return the token directly (for testing)
    console.log('✅ Reset token generated for:', email);
    console.log('🔗 Reset token:', resetToken);

    res.json({
      success: true,
      message: 'Password reset link has been sent to your email',
      // Remove this in production - only for testing
      resetToken: resetToken,
      resetLink: `http://localhost:3001/reset-password?token=${resetToken}`
    });
  } catch (error) {
    console.error('❌ Forgot password error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to process request',
      details: error.message 
    });
  }
};

// Reset Password - Update password with token
exports.resetPassword = async (req, res) => {
  try {
    console.log('🔄 Reset password request');
    
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ 
        success: false,
        error: 'Token and new password are required' 
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false,
        error: 'Password must be at least 6 characters' 
      });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ 
        success: false,
        error: 'Invalid or expired reset token' 
      });
    }

    // Find user
    const user = await User.findByPk(decoded.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false,
        error: 'User not found' 
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    console.log('✅ Password reset successful for:', user.email);

    res.json({
      success: true,
      message: 'Password has been reset successfully'
    });
  } catch (error) {
    console.error('❌ Reset password error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to reset password',
      details: error.message 
    });
  }
};

// Google Sign-In
exports.googleSignIn = async (req, res) => {
  try {
    console.log('🔐 Google sign-in request:', req.body);
    
    const { email, name, googleId, photoUrl } = req.body;

    if (!email || !googleId) {
      return res.status(400).json({ 
        success: false,
        error: 'Email and Google ID are required' 
      });
    }

    // Check if user exists
    let user = await User.findOne({ where: { email } });

    if (user) {
      // User exists - update Google ID if not set
      if (!user.googleId) {
        user.googleId = googleId;
        if (photoUrl) user.profilePicture = photoUrl;
        await user.save();
      }
      console.log('✅ Existing user logged in via Google:', email);
    } else {
      // Create new user
      user = await User.create({
        name: name || email.split('@')[0],
        email,
        googleId,
        profilePicture: photoUrl,
        phone: '', // Optional for Google sign-in
        password: Math.random().toString(36).slice(-8), // Random password (won't be used)
        isActive: true
      });
      console.log('✅ New user created via Google:', email);
    }

    const token = generateToken(user.id);

    res.json({
      success: true,
      message: 'Google sign-in successful',
      token,
      user
    });
  } catch (error) {
    console.error('❌ Google sign-in error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Google sign-in failed',
      details: error.message 
    });
  }
};



// Generate One-Time Admin Login Token
exports.generateAdminToken = async (req, res) => {
  try {
    console.log('🔑 Generate admin token request');
    
    const userId = req.user.id; // From JWT middleware
    
    // Verify user is admin
    const user = await User.findByPk(userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Admin access required'
      });
    }
    
    // Generate one-time token
    const oneTimeToken = generateOneTimeToken(userId);
    
    // Generate dashboard URL with token
    const dashboardUrl = `http://localhost:3000/auto-login?token=${oneTimeToken}`;
    
    console.log('✅ One-time token generated for admin:', user.email);
    
    res.json({
      success: true,
      message: 'One-time login token generated',
      dashboardUrl,
      token: oneTimeToken,
      expiresIn: 300 // 5 minutes
    });
  } catch (error) {
    console.error('❌ Generate admin token error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate token',
      details: error.message
    });
  }
};

// Verify One-Time Token and Login
exports.verifyOneTimeToken = async (req, res) => {
  try {
    console.log('🔐 Verify one-time token request');
    
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({
        success: false,
        error: 'Token is required'
      });
    }
    
    // Check if token exists
    const tokenData = oneTimeTokens.get(token);
    
    if (!tokenData) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired token'
      });
    }
    
    // Check if token expired
    if (Date.now() > tokenData.expires) {
      oneTimeTokens.delete(token);
      return res.status(401).json({
        success: false,
        error: 'Token expired'
      });
    }
    
    // Get user
    const user = await User.findByPk(tokenData.userId);
    
    if (!user || user.role !== 'admin') {
      oneTimeTokens.delete(token);
      return res.status(401).json({
        success: false,
        error: 'Invalid user'
      });
    }
    
    // Delete one-time token (can only be used once)
    oneTimeTokens.delete(token);
    
    // Generate JWT token
    const jwtToken = generateToken(user.id);
    
    console.log('✅ One-time token verified for:', user.email);
    
    res.json({
      success: true,
      message: 'Login successful',
      token: jwtToken,
      user
    });
  } catch (error) {
    console.error('❌ Verify one-time token error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to verify token',
      details: error.message
    });
  }
};


// Get Current User
exports.getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id; // From JWT middleware
    
    const user = await User.findByPk(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    res.json({
      success: true,
      user
    });
  } catch (error) {
    console.error('❌ Get current user error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get user',
      details: error.message
    });
  }
};
