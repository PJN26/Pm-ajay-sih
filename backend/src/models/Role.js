import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema({
  role_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  permissions: {
    type: Map,
    of: Boolean,
    default: {}
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'roles',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

const Role = mongoose.model('Role', roleSchema);

export default Role;
