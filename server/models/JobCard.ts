import mongoose from 'mongoose';

const jobCardSchema = new mongoose.Schema({
  trainId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'closed'],
    default: 'open',
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  assignedTo: {
    type: String,
    required: true,
  },
  documentUrl: {
    type: String,
  },
  summary: {
    type: String,
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
}, {
  timestamps: true,
});

export const JobCard = mongoose.model('JobCard', jobCardSchema);