import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  table_name: {
    type: String,
    required: true,
    trim: true
  },
  record_id: {
    type: String,
    required: true
  },
  action: {
    type: String,
    enum: ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'VIEW', 'EXPORT'],
    required: true
  },
  performed_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  old_values: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  new_values: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  description: {
    type: String
  },
  ip_address: {
    type: String,
    trim: true
  },
  user_agent: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'audit_logs',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
auditLogSchema.index({ table_name: 1, record_id: 1, created_at: -1 });
auditLogSchema.index({ performed_by: 1, created_at: -1 });
auditLogSchema.index({ action: 1, created_at: -1 });
auditLogSchema.index({ created_at: -1 });

const AuditLog = mongoose.model('AuditLog', auditLogSchema);

export default AuditLog;
