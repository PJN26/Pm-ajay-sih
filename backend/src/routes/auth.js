import express from 'express';
import bcrypt from 'bcryptjs';
import { body } from 'express-validator';
import { User, Role, Agency } from '../models/index.js';
import { generateToken, generateRefreshToken, authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/errorHandler.js';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public (but should be restricted in production)
router.post(
  '/register',
  [
    body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('full_name').notEmpty().withMessage('Full name is required'),
    body('role_id').isInt().withMessage('Role ID must be a valid integer'),
    body('phone').optional().isMobilePhone('en-IN').withMessage('Please provide a valid Indian phone number')
  ],
  validate,
  async (req, res, next) => {
    try {
      const { username, email, password, full_name, role_id, agency_id, state, district, phone } = req.body;

      // Check if user already exists
      const existingUser = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Username or email already exists'
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

      // Create new user
      const user = await User.create({
        username,
        email,
        password_hash: hashedPassword,
        full_name,
        role_id,
        agency_id: agency_id || null,
        state: state || null,
        district: district || null,
        phone: phone || null,
        is_active: true
      });

      // Generate token
      const token = generateToken(user._id, user.email, user.role_id);

      // Log audit
      await logAudit('user_accounts', user._id.toString(), 'CREATE', user._id, null, user.toObject(), 'User registered', req.ip, req.get('user-agent'));

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            full_name: user.full_name,
            role_id: user.role_id
          },
          token
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post(
  '/login',
  [
    body('username').notEmpty().withMessage('Username or email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  validate,
  async (req, res, next) => {
    try {
      const { username, password } = req.body;

      // Find user by username or email and populate related data
      const user = await User.findOne({
        $or: [{ username }, { email: username }]
      })
        .populate('role_id', 'role_name permissions')
        .populate('agency_id', 'agency_name')
        .lean();

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Check if user is active
      if (!user.is_active) {
        return res.status(403).json({
          success: false,
          message: 'Your account has been deactivated. Please contact administrator.'
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password_hash);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Generate tokens
      const token = generateToken(user._id, user.email, user.role_id._id);
      const refreshToken = generateRefreshToken(user._id);

      // Update last login
      await User.findByIdAndUpdate(user._id, { last_login: new Date() });

      // Log audit
      await logAudit('user_accounts', user._id.toString(), 'LOGIN', user._id, null, null, 'User logged in', req.ip, req.get('user-agent'));

      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            full_name: user.full_name,
            role: user.role_id?.role_name,
            permissions: user.role_id?.permissions,
            agency_id: user.agency_id?._id,
            agency_name: user.agency_id?.agency_name,
            state: user.state,
            district: user.district
          },
          token,
          refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   POST /api/auth/change-password
// @desc    Change user password
// @access  Private
router.post(
  '/change-password',
  authenticate,
  [
    body('current_password').notEmpty().withMessage('Current password is required'),
    body('new_password').isLength({ min: 8 }).withMessage('New password must be at least 8 characters')
  ],
  validate,
  async (req, res, next) => {
    try {
      const { current_password, new_password } = req.body;
      const userId = req.user._id;

      // Get current password hash
      const user = await User.findById(userId).select('password_hash');

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Verify current password
      const isPasswordValid = await bcrypt.compare(current_password, user.password_hash);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect'
        });
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(new_password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

      // Update password
      await User.findByIdAndUpdate(userId, {
        password_hash: hashedPassword,
        password_changed_at: new Date()
      });

      // Log audit
      await logAudit('user_accounts', userId.toString(), 'UPDATE', userId, null, null, 'Password changed', req.ip, req.get('user-agent'));

      res.json({
        success: true,
        message: 'Password changed successfully'
      });
    } catch (error) {
      next(error);
    }
  }
);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', authenticate, async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: req.user
    });
  } catch (error) {
    next(error);
  }
});

export default router;
