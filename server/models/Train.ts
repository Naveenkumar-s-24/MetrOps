import mongoose from 'mongoose';

const trainSchema = new mongoose.Schema({
  number: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['operational', 'maintenance', 'withdrawn'],
    default: 'operational',
  },
  clearanceStatus: {
    type: String,
    enum: ['pending', 'cleared', 'expired'],
    default: 'pending',
  },
  mileage: {
    type: Number,
    required: true,
    default: 0,
  },
  location: {
    type: String,
    required: true,
  },
  maintenanceDue: {
    type: Date,
    required: true,
  },
  lastMaintenance: {
    type: Date,
  },
  assignedOperator: {
    type: String,
  },
  notes: {
    type: String,
  },
}, {
  timestamps: true,
});

export const Train = mongoose.model('Train', trainSchema);