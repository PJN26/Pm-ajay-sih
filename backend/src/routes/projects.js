import express from 'express';
import { body, param, query as expressQuery } from 'express-validator';
import { Project, Agency, Component } from '../models/index.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/errorHandler.js';
import { logAudit } from '../middleware/audit.js';

const router = express.Router();

router.use(authenticate);

// @route   GET /api/projects
// @desc    Get all projects with filters
// @access  Private
router.get('/', async (req, res, next) => {
  try {
    const { state, district, status, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    
    // Role-based filtering
    if (req.user.role_name === 'State Nodal Officer') {
      filter.state = req.user.state;
    } else if (req.user.role_name === 'District Officer') {
      filter.state = req.user.state;
      filter.district = req.user.district;
    } else if (req.user.role_name === 'Agency User' && req.user.agency_id) {
      filter.agency_id = req.user.agency_id;
    }

    if (state) filter.state = state;
    if (district) filter.district = district;
    if (status) filter.status = status;

    const projects = await Project.find(filter)
      .populate('component_id', 'component_name')
      .populate('agency_id', 'agency_name')
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Project.countDocuments(filter);

    res.json({
      success: true,
      data: {
        projects,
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

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Private
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('component_id', 'component_name description')
      .populate('agency_id', 'agency_name agency_type')
      .populate('created_by', 'full_name email')
      .lean();

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/projects
// @desc    Create new project
// @access  Private
router.post('/', authorize('Central Administrator', 'State Nodal Officer', 'District Officer'), async (req, res, next) => {
  try {
    const projectData = {
      ...req.body,
      created_by: req.user._id
    };

    const project = await Project.create(projectData);

    await logAudit('projects', project._id.toString(), 'CREATE', req.user._id, null, project.toObject(), 'Project created', req.ip, req.get('user-agent'));

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/projects/:id
// @desc    Update project
// @access  Private
router.put('/:id', authorize('Central Administrator', 'State Nodal Officer', 'District Officer'), async (req, res, next) => {
  try {
    const oldProject = await Project.findById(req.params.id).lean();
    if (!oldProject) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const updates = { ...req.body, updated_at: new Date() };
    const project = await Project.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

    await logAudit('projects', req.params.id, 'UPDATE', req.user._id, oldProject, project.toObject(), 'Project updated', req.ip, req.get('user-agent'));

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: project
    });
  } catch (error) {
    next(error);
  }
});

export default router;
