import jwt from 'jsonwebtoken';
import { User, Role } from '../models/index.js';

// Generate JWT token
export const generateToken = (userId, email, roleId) => {
  return jwt.sign(
    { userId, email, roleId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// Generate refresh token
export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || '90d' }
  );
};

// Verify JWT token
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

// Authentication middleware
export const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Please login to access this resource.'
      });
    }

    const token = authHeader.split(' ')[1];
    
    // Verify token
    const decoded = verifyToken(token);
    
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token. Please login again.'
      });
    }

    // Get user details from database
    const user = await User.findById(decoded.userId)
      .populate('role_id', 'role_name permissions')
      .populate('agency_id', 'agency_name')
      .lean();

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if user is active
    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact administrator.'
      });
    }

    // Attach user to request with compatible structure
    req.user = {
      _id: user._id,
      user_id: user._id, // For backward compatibility
      username: user.username,
      email: user.email,
      full_name: user.full_name,
      role_id: user.role_id._id,
      role_name: user.role_id.role_name,
      permissions: user.role_id.permissions,
      agency_id: user.agency_id?._id,
      state: user.state,
      district: user.district,
      is_active: user.is_active
    };
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authentication failed',
      error: error.message
    });
  }
};

// Authorization middleware - check if user has required role
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    if (!roles.includes(req.user.role_name)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required roles: ${roles.join(', ')}`
      });
    }

    next();
  };
};

// Check specific permission
export const checkPermission = (permission) => {
  return (req, res, next) => {
    if (!req.user || !req.user.permissions) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const permissions = req.user.permissions;

    // If user has 'all' permission
    if (permissions.all === true) {
      return next();
    }

    // Check specific permission
    if (permissions[permission] !== true) {
      return res.status(403).json({
        success: false,
        message: `You don't have permission to perform this action. Required: ${permission}`
      });
    }

    next();
  };
};

// State/District level access control
export const checkStateAccess = async (req, res, next) => {
  try {
    const user = req.user;
    const requestedState = req.params.state || req.body.state || req.query.state;

    // Central admin has access to all states
    if (user.role_name === 'Central Administrator' || user.role_name === 'Auditor') {
      return next();
    }

    // State/District users can only access their own state
    if (user.state !== requestedState) {
      return res.status(403).json({
        success: false,
        message: 'You can only access data from your assigned state'
      });
    }

    next();
  } catch (error) {
    console.error('State access check error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authorization check failed'
    });
  }
};

// Agency level access control
export const checkAgencyAccess = async (req, res, next) => {
  try {
    const user = req.user;
    const requestedAgencyId = req.params.agencyId || req.body.agency_id;

    // Central admin and auditors have access to all agencies
    if (user.role_name === 'Central Administrator' || user.role_name === 'Auditor') {
      return next();
    }

    // Agency users can only access their own agency
    if (user.role_name === 'Agency User' && user.agency_id !== requestedAgencyId) {
      return res.status(403).json({
        success: false,
        message: 'You can only access data for your own agency'
      });
    }

    next();
  } catch (error) {
    console.error('Agency access check error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authorization check failed'
    });
  }
};

export default {
  authenticate,
  authorize,
  checkPermission,
  checkStateAccess,
  checkAgencyAccess,
  generateToken,
  generateRefreshToken,
  verifyToken
};
