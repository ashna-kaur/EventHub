

import express from 'express';
import { getAllUsers, updateUserRole, deleteUser, addAdmin, updateEventStatusAdmin } from '../controllers/adminController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);
router.use(restrictTo('admin'));

router.route('/users').get(getAllUsers);
router.route('/users/:id/role').put(updateUserRole);
router.route('/users/:id').delete(deleteUser);
router.route('/addAdmin').post(addAdmin);
router.route('/events/:id/status').put(updateEventStatusAdmin);

export default router;
