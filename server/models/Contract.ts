import mongoose from 'mongoose';

const contractSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  contractAmount: {
    type: Number,
    required: true,
  },
  trainCount: {
    type: Number,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active',
  },
  trainsAssigned: [{
    type: String,
  }],
}, {
  timestamps: true,
});

export const Contract = mongoose.model('Contract', contractSchema);