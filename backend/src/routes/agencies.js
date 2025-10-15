import express from 'express';
import { body, param, query as expressQuery } from 'express-validator';
import { Agency, Component } from '../models/index.js';
import { authenticate, authorize, checkPermission } from '../middleware/auth.js';
import { validate } from '../middleware/errorHandler.js';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// @route   GET /api/agencies
// @desc    Get all agencies with filters
// @access  Private
router.get(
  '/',
  [
    expressQuery('state').optional().trim(),
    expressQuery('district').optional().trim(),
    expressQuery('agency_type').optional().trim(),
    expressQuery('is_active').optional().isBoolean(),
    expressQuery('page').optional().isInt({ min: 1 }),
    expressQuery('limit').optional().isInt({ min: 1, max: 100 })
  ],
  validate,
  async (req, res, next) => {
    try {
      const { state, district, agency_type, is_active, page = 1, limit = 10, search } = req.query;
      const skip = (page - 1) * limit;

      // Build filter query
      const filter = {};

      // Apply filters based on user role
      if (req.user.role_name === 'State Nodal Officer') {
        filter.state = req.user.state;
      } else if (req.user.role_name === 'District Officer') {
        filter.state = req.user.state;
        filter.district = req.user.district;
      } else if (req.user.role_name === 'Agency User' && req.user.agency_id) {
        filter._id = req.user.agency_id;
      }

      // Apply optional filters
      if (state) filter.state = state;
      if (district) filter.district = district;
      if (agency_type) filter.agency_type = agency_type;
      if (is_active !== undefined) filter.is_active = is_active === 'true';

      // Search functionality
      if (search) {
        filter.$or = [
          { agency_name: { $regex: search, $options: 'i' } },
          { contact_person: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }

      // Get agencies with pagination
      const agencies = await Agency.find(filter)
        .populate('component_id', 'component_name')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean();

      // Get total count
      const total = await Agency.countDocuments(filter);

      res.json({
        success: true,
        data: {
          agencies,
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
  }
);

// @route   GET /api/agencies/:id
// @desc    Get single agency by ID
// @access  Private
router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid agency ID')],
  validate,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      const agency = await Agency.findById(id)
        .populate('component_id', 'component_name description')
        .lean();

      if (!agency) {
        return res.status(404).json({
          success: false,
          message: 'Agency not found'
        });
      }

      // Check access permissions
      if (req.user.role_name === 'Agency User' && agency._id.toString() !== req.user.agency_id?.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }

      res.json({
        success: true,
        data: agency
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   POST /api/agencies
// @desc    Create new agency
// @access  Private (Central Admin, State Nodal Officer)
router.post(
  '/',
  authorize('Central Administrator', 'State Nodal Officer'),
  [
    body('component_id').isMongoId().withMessage('Invalid component ID'),
    body('agency_name').trim().notEmpty().withMessage('Agency name is required'),
    body('agency_type').isIn(['CENTRAL', 'STATE', 'DISTRICT', 'NGO', 'IMPLEMENTING']).withMessage('Invalid agency type'),
    body('state').optional().trim(),
    body('district').optional().trim(),
    body('contact_person').optional().trim(),
    body('email').optional().isEmail().withMessage('Invalid email'),
    body('phone').optional().trim()
  ],
  validate,
  async (req, res, next) => {
    try {
      const agencyData = req.body;

      // Check if component exists
      const component = await Component.findById(agencyData.component_id);
      if (!component) {
        return res.status(404).json({
          success: false,
          message: 'Component not found'
        });
      }

      // Create agency
      const agency = await Agency.create(agencyData);

      // Log audit
      await logAudit('agencies', agency._id.toString(), 'CREATE', req.user._id, null, agency.toObject(), 'Agency created', req.ip, req.get('user-agent'));

      res.status(201).json({
        success: true,
        message: 'Agency created successfully',
        data: agency
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   PUT /api/agencies/:id
// @desc    Update agency
// @access  Private (Central Admin, State Nodal Officer)
router.put(
  '/:id',
  authorize('Central Administrator', 'State Nodal Officer'),
  [
    param('id').isMongoId().withMessage('Invalid agency ID'),
    body('agency_name').optional().trim(),
    body('agency_type').optional().isIn(['CENTRAL', 'STATE', 'DISTRICT', 'NGO', 'IMPLEMENTING']),
    body('contact_person').optional().trim(),
    body('email').optional().isEmail(),
    body('phone').optional().trim(),
    body('is_active').optional().isBoolean()
  ],
  validate,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const oldAgency = await Agency.findById(id).lean();
      if (!oldAgency) {
        return res.status(404).json({
          success: false,
          message: 'Agency not found'
        });
      }

      updates.updated_at = new Date();
      const agency = await Agency.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

      // Log audit
      await logAudit('agencies', id, 'UPDATE', req.user._id, oldAgency, agency.toObject(), 'Agency updated', req.ip, req.get('user-agent'));

      res.json({
        success: true,
        message: 'Agency updated successfully',
        data: agency
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   DELETE /api/agencies/:id
// @desc    Delete agency (soft delete)
// @access  Private (Central Admin only)
router.delete(
  '/:id',
  authorize('Central Administrator'),
  [param('id').isMongoId().withMessage('Invalid agency ID')],
  validate,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      const agency = await Agency.findByIdAndUpdate(
        id,
        { is_active: false, updated_at: new Date() },
        { new: true }
      );

      if (!agency) {
        return res.status(404).json({
          success: false,
          message: 'Agency not found'
        });
      }

      // Log audit
      await logAudit('agencies', id, 'DELETE', req.user._id, null, null, 'Agency deactivated', req.ip, req.get('user-agent'));

      res.json({
        success: true,
        message: 'Agency deactivated successfully'
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   GET /api/agencies/stats/summary
// @desc    Get agency statistics
// @access  Private
router.get('/stats/summary', async (req, res, next) => {
  try {
    const filter = {};

    // Apply role-based filtering
    if (req.user.role_name === 'State Nodal Officer') {
      filter.state = req.user.state;
    } else if (req.user.role_name === 'District Officer') {
      filter.state = req.user.state;
      filter.district = req.user.district;
    }

    const stats = await Agency.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$agency_type',
          count: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$is_active', true] }, 1, 0] }
          }
        }
      }
    ]);

    const total = await Agency.countDocuments(filter);
    const activeCount = await Agency.countDocuments({ ...filter, is_active: true });

    res.json({
      success: true,
      data: {
        total,
        active: activeCount,
        inactive: total - activeCount,
        byType: stats
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
