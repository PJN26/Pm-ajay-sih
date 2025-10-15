import express from 'express';
import { User, Role } from '../models/index.js';
import { authenticate, authorize } from '../middleware/auth.js';
import bcrypt from 'bcryptjs';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

router.use(authenticate);
router.use(authorize('Central Administrator')); // Only admins can manage users

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, role_id, state, is_active } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (role_id) filter.role_id = role_id;
    if (state) filter.state = state;
    if (is_active !== undefined) filter.is_active = is_active === 'true';

    const users = await User.find(filter)
      .select('-password_hash')
      .populate('role_id', 'role_name')
      .populate('agency_id', 'agency_name')
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      data: {
        users,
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

// @route   GET /api/users/:id
// @desc    Get single user
// @access  Private (Admin only)
router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password_hash')
      .populate('role_id', 'role_name permissions')
      .populate('agency_id', 'agency_name')
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin only)
router.put('/:id', async (req, res, next) => {
  try {
    const { password, ...updates } = req.body;

    if (password) {
      updates.password_hash = await bcrypt.hash(password, 10);
      updates.password_changed_at = new Date();
    }

    updates.updated_at = new Date();

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
      .select('-password_hash');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await logAudit('user_accounts', req.params.id, 'UPDATE', req.user._id, null, null, 'User updated', req.ip, req.get('user-agent'));

    res.json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
});

export default router;
