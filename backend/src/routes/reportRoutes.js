import express from 'express';
import { createReport, getAllReports, updateReportStatus } from '../controllers/reportController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

// User routes
router.route('/').post(protect, createReport);

// Admin routes
router.use(protect);
router.use(restrictTo('admin'));

router.route('/').get(getAllReports);
router.route('/:id/status').put(updateReportStatus);

export default router;