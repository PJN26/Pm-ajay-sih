import mongoose from 'mongoose';

const agencySchema = new mongoose.Schema({
  component_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Component',
    required: true
  },
  agency_name: {
    type: String,
    required: true,
    trim: true
  },
  agency_type: {
    type: String,
    enum: ['CENTRAL', 'STATE', 'DISTRICT', 'NGO', 'IMPLEMENTING'],
    required: true
  },
  state: {
    type: String,
    trim: true
  },
  district: {
    type: String,
    trim: true
  },
  contact_person: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String
  },
  pincode: {
    type: String,
    trim: true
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
  registration_number: {
    type: String,
    trim: true
  },
  pan_number: {
    type: String,
    trim: true
  },
  bank_details: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  is_active: {
    type: Boolean,
    default: true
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
  collection: 'agencies',
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Index for geospatial queries
agencySchema.index({ location: '2dsphere' });
agencySchema.index({ component_id: 1, state: 1 });
agencySchema.index({ agency_type: 1, is_active: 1 });

const Agency = mongoose.model('Agency', agencySchema);

export default Agency;
