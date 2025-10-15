import express from 'express';
import { AuditLog, User } from '../models/index.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

// @route   GET /api/audit
// @desc    Get audit logs
// @access  Private (Admin, Auditor)
router.get('/', authorize('Central Administrator', 'Auditor'), async (req, res, next) => {
  try {
    const { table_name, action, performed_by, page = 1, limit = 50, start_date, end_date } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    
    if (table_name) filter.table_name = table_name;
    if (action) filter.action = action;
    if (performed_by) filter.performed_by = performed_by;
    
    if (start_date || end_date) {
      filter.created_at = {};
      if (start_date) filter.created_at.$gte = new Date(start_date);
      if (end_date) filter.created_at.$lte = new Date(end_date);
    }

    const auditLogs = await AuditLog.find(filter)
      .populate('performed_by', 'full_name email username')
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await AuditLog.countDocuments(filter);

    res.json({
      success: true,
      data: {
        auditLogs,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/audit/stats
// @desc    Get audit statistics
// @access  Private (Admin, Auditor)
router.get('/stats', authorize('Central Administrator', 'Auditor'), async (req, res, next) => {
  try {
    const actionStats = await AuditLog.aggregate([
      {
        $group: {
          _id: '$action',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const tableStats = await AuditLog.aggregate([
      {
        $group: {
          _id: '$table_name',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const totalLogs = await AuditLog.countDocuments();

    res.json({
      success: true,
      data: {
        totalLogs,
        byAction: actionStats,
        byTable: tableStats
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
