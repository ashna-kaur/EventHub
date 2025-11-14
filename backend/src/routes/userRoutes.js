const express = require('express');
const { body } = require('express-validator');
const { auth, adminOnly } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/errorHandler');
const userController = require('../controllers/userController');

const router = express.Router();

// User profile routes
router.get('/me', auth, userController.getUserById);
router.put('/profile', auth, userController.updateProfile);
router.delete('/account', auth, userController.deleteAccount);

// Admin routes
router.get('/', auth, adminOnly, userController.getAllUsers);
router.get('/:id', auth, userController.getUserById);
router.patch('/:userId/block', auth, adminOnly, userController.toggleBlockUser);
router.patch('/:userId/role', auth, adminOnly, [
  body('role').isIn(['user', 'admin']),
  handleValidationErrors
], userController.changeUserRole);

module.exports = router;
