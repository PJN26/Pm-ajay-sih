import mongoose from 'mongoose';

const fundFlowSchema = new mongoose.Schema({
  project_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  from_agency_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agency',
    required: true
  },
  to_agency_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agency',
    required: true
  },
  transaction_type: {
    type: String,
    enum: ['ALLOCATION', 'RELEASE', 'UTILIZATION', 'REFUND', 'TRANSFER'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  transaction_date: {
    type: Date,
    default: Date.now
  },
  transaction_ref: {
    type: String,
    trim: true
  },
  pfms_reference: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['PENDING', 'APPROVED', 'COMPLETED', 'REJECTED', 'FAILED'],
    default: 'PENDING'
  },
  remarks: {
    type: String
  },
  approved_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approved_at: {
    type: Date
  },
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'fund_flows',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
fundFlowSchema.index({ project_id: 1, transaction_date: -1 });
fundFlowSchema.index({ from_agency_id: 1, transaction_date: -1 });
fundFlowSchema.index({ to_agency_id: 1, transaction_date: -1 });
fundFlowSchema.index({ status: 1 });
fundFlowSchema.index({ transaction_ref: 1 });

const FundFlow = mongoose.model('FundFlow', fundFlowSchema);

export default FundFlow;
