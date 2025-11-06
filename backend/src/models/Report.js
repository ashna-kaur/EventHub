import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  reporterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  reportedEntityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  reportedEntityType: {
    type: String,
    enum: ['Event', 'User'],
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'resolved', 'rejected'],
    default: 'pending',
  },
}, { timestamps: true });

const Report = mongoose.model('Report', reportSchema);

export default Report;