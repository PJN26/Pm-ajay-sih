import express from 'express';
import { Communication, User } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

router.use(authenticate);

// @route   GET /api/communication
// @desc    Get all messages for current user
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, is_read } = req.query;
    const skip = (page - 1) * limit;

    const filter = {
      $or: [
        { from_user_id: req.user._id },
        { to_user_id: req.user._id }
      ]
    };

    if (is_read !== undefined) {
      filter.is_read = is_read === 'true';
      filter.to_user_id = req.user._id; // Only filter read status for received messages
    }

    const messages = await Communication.find(filter)
      .populate('from_user_id', 'full_name email')
      .populate('to_user_id', 'full_name email')
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Communication.countDocuments(filter);
    const unreadCount = await Communication.countDocuments({ to_user_id: req.user._id, is_read: false });

    res.json({
      success: true,
      data: {
        messages,
        unreadCount,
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

// @route   POST /api/communication
// @desc    Send a message
// @access  Private
router.post('/', async (req, res, next) => {
  try {
    const messageData = {
      from_user_id: req.user._id,
      to_user_id: req.body.to_user_id,
      subject: req.body.subject,
      message: req.body.message,
      priority: req.body.priority || 'MEDIUM'
    };

    const message = await Communication.create(messageData);

    await logAudit('communication_logs', message._id.toString(), 'CREATE', req.user._id, null, message.toObject(), 'Message sent', req.ip, req.get('user-agent'));

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: message
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/communication/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', async (req, res, next) => {
  try {
    const message = await Communication.findOneAndUpdate(
      {
        _id: req.params.id,
        to_user_id: req.user._id
      },
      {
        is_read: true,
        read_at: new Date()
      },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message marked as read'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
