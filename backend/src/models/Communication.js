import mongoose from 'mongoose';

const communicationSchema = new mongoose.Schema({
  from_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  to_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  is_read: {
    type: Boolean,
    default: false
  },
  read_at: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'],
    default: 'MEDIUM'
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'communication_logs',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
communicationSchema.index({ from_user_id: 1, created_at: -1 });
communicationSchema.index({ to_user_id: 1, is_read: 1, created_at: -1 });

const Communication = mongoose.model('Communication', communicationSchema);

export default Communication;
