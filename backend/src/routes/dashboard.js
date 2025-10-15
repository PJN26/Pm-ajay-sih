import express from 'express';
import { Project, Agency, FundFlow, User } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

// @route   GET /api/dashboard/overview
// @desc    Get dashboard overview statistics
// @access  Private
router.get('/overview', async (req, res, next) => {
  try {
    const filter = {};
    
    // Apply role-based filtering
    if (req.user.role_name === 'State Nodal Officer') {
      filter.state = req.user.state;
    } else if (req.user.role_name === 'District Officer') {
      filter.state = req.user.state;
      filter.district = req.user.district;
    }

    // Count statistics
    const totalProjects = await Project.countDocuments(filter);
    const activeProjects = await Project.countDocuments({ ...filter, status: 'IN_PROGRESS' });
    const completedProjects = await Project.countDocuments({ ...filter, status: 'COMPLETED' });
    const totalAgencies = await Agency.countDocuments(filter);

    // Budget statistics
    const budgetStats = await Project.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalAllocated: { $sum: '$budget_allocated' },
          totalUtilized: { $sum: '$budget_utilized' }
        }
      }
    ]);

    // Beneficiary statistics
    const beneficiaryStats = await Project.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalTarget: { $sum: '$beneficiaries_target' },
          totalCovered: { $sum: '$beneficiaries_covered' }
        }
      }
    ]);

    // Recent projects
    const recentProjects = await Project.find(filter)
      .populate('agency_id', 'agency_name')
      .sort({ created_at: -1 })
      .limit(5)
      .lean();

    res.json({
      success: true,
      data: {
        projects: {
          total: totalProjects,
          active: activeProjects,
          completed: completedProjects
        },
        agencies: {
          total: totalAgencies
        },
        budget: budgetStats[0] || { totalAllocated: 0, totalUtilized: 0 },
        beneficiaries: beneficiaryStats[0] || { totalTarget: 0, totalCovered: 0 },
        recentProjects
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/dashboard/charts
// @desc    Get data for dashboard charts
// @access  Private
router.get('/charts', async (req, res, next) => {
  try {
    const filter = {};
    
    if (req.user.role_name === 'State Nodal Officer') {
      filter.state = req.user.state;
    } else if (req.user.role_name === 'District Officer') {
      filter.state = req.user.state;
      filter.district = req.user.district;
    }

    // Projects by status
    const projectsByStatus = await Project.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Projects by state
    const projectsByState = await Project.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$state',
          count: { $sum: 1 },
          totalBudget: { $sum: '$budget_allocated' }
        }
      },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        projectsByStatus,
        projectsByState
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
