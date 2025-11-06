import User from '../models/User.js';
import { AppError } from '../middlewares/errorHandler.js';

// Register a new user
const registerUser = async (name, email, password, role) => {
    const newUser = await User.create({
        name,
        email,
        password,
        role,
    });
    return newUser;
};

// Find user by email
const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

// Add admin
const addAdmin = async (email) => {
    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError('User not found', 404);
    }
    user.role = 'admin';
    await user.save();
    return user;
};

export { registerUser, findUserByEmail, addAdmin };
