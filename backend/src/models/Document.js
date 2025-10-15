import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  project_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  document_type: {
    type: String,
    enum: ['PROPOSAL', 'APPROVAL', 'REPORT', 'INVOICE', 'RECEIPT', 'OTHER'],
    required: true
  },
  document_name: {
    type: String,
    required: true,
    trim: true
  },
  file_path: {
    type: String,
    required: true
  },
  file_size: {
    type: Number
  },
  mime_type: {
    type: String
  },
  uploaded_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'project_documents',
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
documentSchema.index({ project_id: 1, document_type: 1 });
documentSchema.index({ uploaded_by: 1, created_at: -1 });

const Document = mongoose.model('Document', documentSchema);

export default Document;
