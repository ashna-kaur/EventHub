import asyncHandler from 'express-async-handler';
import { addAdmin, findUserByEmail } from '../services/userService.js';
import * as eventService from '../services/eventService.js';
import User from '../models/User.js';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({}).select('-password'); // Exclude password field
    res.status(200).json(users);
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
        res.status(400);
        throw new Error('Invalid role specified.');
    }

    try {
        const user = await User.findByIdAndUpdate(id, { role }, { new: true, runValidators: true }).select('-password');

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }
        res.status(200).json({ message: 'User removed' });
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

// @desc    Update event status (approve/reject)
// @route   PUT /api/admin/events/:id/status
// @access  Private/Admin
const updateEventStatusAdmin = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const event = await eventService.updateEventStatus(id, status);
        res.status(200).json(event);
    } catch (error) {
        res.status(400);
        throw new Error(error.message);
    }
});

export { getAllUsers, updateUserRole, deleteUser, addAdmin, updateEventStatusAdmin };
