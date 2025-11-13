import asyncHandler from 'express-async-handler';
import Report from '../models/Report.js';
import { AppError } from '../middlewares/errorHandler.js';
import { notifyRealTime } from '../socket/socketHandler.js';

// @desc    Create a new report
// @route   POST /api/reports
// @access  Private
const createReport = asyncHandler(async (req, res) => {
  const { reportedEntityId, reportedEntityType, reason } = req.body;
  const reporterId = req.user._id; // Assuming user is authenticated and req.user is populated

  if (!reportedEntityId || !reportedEntityType || !reason) {
    throw new AppError('Please provide reportedEntityId, reportedEntityType, and reason', 400);
  }

  const report = await Report.create({
    reporterId,
    reportedEntityId,
    reportedEntityType,
    reason,
  });

  notifyRealTime(null, 'reportCreated', {
    reportId: report._id,
    reportedEntityId: report.reportedEntityId,
    reportedEntityType: report.reportedEntityType,
    reason: report.reason,
    reporterId: report.reporterId,
  });

  res.status(201).json(report);
});

// @desc    Get all reports (Admin only)
// @route   GET /api/admin/reports
// @access  Private/Admin
const getAllReports = asyncHandler(async (req, res) => {
  const reports = await Report.find({}).populate('reporterId', 'name email');
  res.status(200).json(reports);
});

// @desc    Update report status (Admin only)
// @route   PUT /api/admin/reports/:id/status
// @access  Private/Admin
const updateReportStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['pending', 'resolved', 'rejected'].includes(status)) {
    throw new AppError('Invalid report status', 400);
  }

  const report = await Report.findByIdAndUpdate(id, { status }, { new: true });

  if (!report) {
    throw new AppError('Report not found', 404);
  }

  res.status(200).json(report);
});

export { createReport, getAllReports, updateReportStatus };