const express = require('express');
const { body } = require('express-validator');
const { auth, adminOnly } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/errorHandler');
const authController = require('../controllers/authController');

const router = express.Router();

// Public routes
router.post('/register', [
  body('username').trim().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  handleValidationErrors
], authController.register);

router.post('/login', [
  body('email').isEmail(),
  body('password').exists(),
  handleValidationErrors
], authController.login);

// Protected routes
router.get('/me', auth, authController.getCurrentUser);
router.post('/logout', auth, authController.logout);

// Password reset
router.post('/request-reset', [
  body('email').isEmail(),
  handleValidationErrors
], authController.requestPasswordReset);

router.post('/reset-password', [
  body('token').exists(),
  body('password').isLength({ min: 6 }),
  handleValidationErrors
], authController.resetPassword);

module.exports = router;
