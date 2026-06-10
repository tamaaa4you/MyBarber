const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validateRegister, validateLogin } = require('../middleware/validators');
const { authenticate } = require('../middleware/auth');

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.post('/google-signin', authController.googleSignIn);

// Get current user (requires authentication)
router.get('/me', authenticate, authController.getCurrentUser);

// Admin auto-login endpoints
router.post('/generate-admin-token', authenticate, authController.generateAdminToken);
router.post('/verify-one-time-token', authController.verifyOneTimeToken);

module.exports = router;
