// Auth routes 
// src/routes/authRoutes.js

import express from 'express';
import {
    registerUserController,
    loginUserController,
    getMeController,
    logoutController,
    forgotPasswordController,
    resetPasswordController
}
from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validateRegister, validateLogin } from '../middlewares/validation.js';

const router = express.Router();

// Register new user
router.post('/register', validateRegister, registerUserController);

// Login user
router.post('/login', validateLogin, loginUserController);

// Get current user profile
router.get('/me', protect, getMeController);

// Logout user
router.post('/logout', protect, logoutController);

// Forgot password
router.post('/forgotpassword', forgotPasswordController);

// Reset password
router.patch('/resetpassword/:token', resetPasswordController);

export default router;
