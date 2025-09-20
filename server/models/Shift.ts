import mongoose from 'mongoose';

const shiftSchema = new mongoose.Schema({
  trainNumber: { type: String, required: true },
  operatorName: { type: String, required: true },
  operatorId: { type: String, required: true },
  shiftType: { 
    type: String, 
    enum: ['morning', 'afternoon', 'evening', 'night'], 
    required: true 
  },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  date: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['scheduled', 'active', 'completed', 'cancelled'], 
    default: 'scheduled' 
  },
  workload: { type: Number, default: 100 }
}, {
  timestamps: true
});

export const Shift = mongoose.model('Shift', shiftSchema);