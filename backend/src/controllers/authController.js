

import crypto from 'crypto';
import asyncHandler from 'express-async-handler';
import { registerUser, findUserByEmail } from '../services/userService.js'; // ✅ include .js
import { generateToken } from '../utils/jwt.js';
import User from '../models/User.js';
import { sendEmail } from '../utils/email.js';


// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUserController = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please fill all the fields');
    }

    // Check if user exists
    const userExists = await findUserByEmail(email);
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const user = await registerUser(name, email, password, role);

    if (user) {
        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user.id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUserController = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await findUserByEmail(email);

    if (user && (await user.comparePassword(password))) {
        res.json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user.id),
        });
    } else {
        res.status(401);
        throw new Error('Invalid credentials');
    }
});

// @desc    Get current user data
// @route   GET /api/auth/me
// @access  Private
const getMeController = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

// @desc    Log user out
// @route   POST /api/auth/logout
// @access  Private
const logoutController = asyncHandler(async (req, res) => {
    // In a token-based system, logout is typically handled client-side by deleting the token.
    // However, you might want to blacklist tokens on the server for immediate invalidation.
    // For simplicity, we'll just send a success message here.
    res.status(200).json({ message: 'Logged out successfully' });
});

// @desc    Forgot password
// @route   POST /api/auth/forgotpassword
// @access  Public
const forgotPasswordController = asyncHandler(async (req, res) => {
    const { email } = req.body;

    const user = await findUserByEmail(email);

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    const resetURL = `${req.protocol}://${req.get('host')}/api/auth/resetpassword/${resetToken}`;

    const message = `Forgot your password? Submit a PATCH request with your new password and passwordConfirm to: ${resetURL}.\nIf you didn't forget your password, please ignore this email!`;

    try {
        await sendEmail({
            email: user.email,
            subject: 'Your password reset token (valid for 10 min)',
            template: 'passwordReset',
            data: { resetURL },
        });

        res.status(200).json({
            status: 'success',
            message: 'Token sent to email!',
        });
    } catch (err) {
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save({ validateBeforeSave: false });

        res.status(500);
        throw new Error('There was an error sending the email. Try again later!');
    }
});

// @desc    Reset password
// @route   PATCH /api/auth/resetpassword/:token
// @access  Public
const resetPasswordController = asyncHandler(async (req, res) => {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    const user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
        res.status(400);
        throw new Error('Token is invalid or has expired');
    }

    user.password = req.body.password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    const token = generateToken(user._id);
    res.status(200).json({
        status: 'success',
        token,
    });
});

export { registerUserController, loginUserController, getMeController, logoutController, forgotPasswordController, resetPasswordController };
