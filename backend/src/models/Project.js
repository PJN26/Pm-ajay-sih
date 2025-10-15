import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  component_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Component',
    required: true
  },
  agency_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agency',
    required: true
  },
  project_name: {
    type: String,
    required: true,
    trim: true
  },
  project_code: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  district: {
    type: String,
    trim: true
  },
  description: {
    type: String
  },
  start_date: {
    type: Date
  },
  end_date: {
    type: Date
  },
  status: {
    type: String,
    enum: ['PROPOSED', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'SUSPENDED', 'CANCELLED'],
    default: 'PROPOSED'
  },
  budget_allocated: {
    type: Number,
    default: 0
  },
  budget_utilized: {
    type: Number,
    default: 0
  },
  beneficiaries_target: {
    type: Number,
    default: 0
  },
  beneficiaries_covered: {
    type: Number,
    default: 0
  },
  progress_percentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      default: [0, 0]
    }
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'projects',
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Indexes
projectSchema.index({ location: '2dsphere' });
projectSchema.index({ component_id: 1, status: 1 });
projectSchema.index({ agency_id: 1, status: 1 });
projectSchema.index({ state: 1, district: 1 });
projectSchema.index({ project_code: 1 });

// Virtual for project_id
projectSchema.virtual('project_id').get(function() {
  return this._id;
});

projectSchema.set('toJSON', { virtuals: true });
projectSchema.set('toObject', { virtuals: true });

const Project = mongoose.model('Project', projectSchema);

export default Project;
