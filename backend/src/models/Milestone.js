import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema({
  project_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  milestone_name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String
  },
  target_date: {
    type: Date
  },
  completion_date: {
    type: Date
  },
  status: {
    type: String,
    enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'DELAYED'],
    default: 'PENDING'
  },
  weightage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'project_milestones',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
milestoneSchema.index({ project_id: 1, status: 1 });

const Milestone = mongoose.model('Milestone', milestoneSchema);

export default Milestone;
