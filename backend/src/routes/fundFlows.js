import express from 'express';
import { FundFlow, Project, Agency } from '../models/index.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

router.use(authenticate);

// @route   GET /api/fund-flows
// @desc    Get all fund flow transactions
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const { project_id, status, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (project_id) filter.project_id = project_id;
    if (status) filter.status = status;

    const fundFlows = await FundFlow.find(filter)
      .populate('project_id', 'project_name project_code')
      .populate('from_agency_id', 'agency_name')
      .populate('to_agency_id', 'agency_name')
      .sort({ transaction_date: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await FundFlow.countDocuments(filter);

    res.json({
      success: true,
      data: {
        fundFlows,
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

// @route   POST /api/fund-flows
// @desc    Create new fund flow transaction
// @access  Private
router.post('/', authorize('Central Administrator', 'State Nodal Officer'), async (req, res, next) => {
  try {
    const fundFlowData = {
      ...req.body,
      created_by: req.user._id
    };

    const fundFlow = await FundFlow.create(fundFlowData);

    await logAudit('fund_flows', fundFlow._id.toString(), 'CREATE', req.user._id, null, fundFlow.toObject(), 'Fund flow created', req.ip, req.get('user-agent'));

    res.status(201).json({
      success: true,
      message: 'Fund flow transaction created successfully',
      data: fundFlow
    });
  } catch (error) {
    next(error);
  }
});

export default router;
