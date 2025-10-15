import mongoose from 'mongoose';

const componentSchema = new mongoose.Schema({
  component_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  budget_allocated: {
    type: Number,
    default: 0
  },
  is_active: {
    type: Boolean,
    default: true
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'components',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

const Component = mongoose.model('Component', componentSchema);

export default Component;
