const ActivityLog = require('../models/ActivityLog');
const ActivityService = require('../services/activityService');

module.exports = {
  // List all activity logs (system-generated only)
  async list(req, res) {
    try {
      const filter = {};
      
      // Only show system-generated activities by default
      if (!req.query.includeUserActivities) {
        filter.ip = 'SYSTEM';
      }
      
      if (req.query.user) filter.user = req.query.user;
      if (req.query.action) filter.action = req.query.action;
      if (req.query.resource) filter.resource = req.query.resource;
      if (req.query.startDate) {
        filter.createdAt = { $gte: new Date(req.query.startDate) };
      }
      if (req.query.endDate) {
        filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.endDate) };
      }

      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 50;
      const skip = (page - 1) * limit;

      const logs = await ActivityLog.find(filter)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await ActivityLog.countDocuments(filter);

      res.status(200).json({
        logs,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        },
        systemGenerated: !req.query.includeUserActivities
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single activity log by ID
  async get(req, res) {
    try {
      const log = await ActivityLog.findById(req.params.id).populate('user', 'name email');
      if (!log) return res.status(404).json({ message: 'Activity log not found' });
      res.status(200).json(log);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // System-only: Create activity log (for internal system use)
  async createSystemLog(req, res) {
    try {
      // Only allow system-generated logs
      const { action, resource, resourceId, details } = req.body;
      if (!action) return res.status(400).json({ message: 'Action is required' });
      
      // Verify this is a system request
      if (req.ip !== 'SYSTEM' && !req.headers['x-system-request']) {
        return res.status(403).json({ message: 'Only system can create activity logs' });
      }
      
      const log = await ActivityService.logSystemActivity(action, resource, resourceId, details);
      res.status(201).json(log);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get system activity statistics
  async getSystemStats(req, res) {
    try {
      const filter = { ip: 'SYSTEM' };
      if (req.query.startDate) {
        filter.createdAt = { $gte: new Date(req.query.startDate) };
      }
      if (req.query.endDate) {
        filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.endDate) };
      }

      const stats = await ActivityService.getActivityStats(filter);
      
      // Get system activity summary
      const totalSystemActivities = await ActivityLog.countDocuments({ ip: 'SYSTEM' });
      const todaySystemActivities = await ActivityLog.countDocuments({
        ip: 'SYSTEM',
        createdAt: { $gte: new Date().setHours(0, 0, 0, 0) }
      });

      res.status(200).json({
        stats,
        summary: {
          totalSystemActivities,
          todaySystemActivities,
          systemActions: stats.map(stat => stat._id.action)
        }
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get recent system activities
  async getRecentSystemActivities(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 20;
      const filter = { ip: 'SYSTEM' };
      if (req.query.action) filter.action = req.query.action;

      const activities = await ActivityService.getRecentActivities(limit, filter);
      res.status(200).json({
        activities,
        systemGenerated: true,
        count: activities.length
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get system activity by resource type
  async getSystemActivityByResource(req, res) {
    try {
      const resource = req.params.resource;
      const filter = { 
        ip: 'SYSTEM',
        resource: resource 
      };
      
      if (req.query.startDate) {
        filter.createdAt = { $gte: new Date(req.query.startDate) };
      }
      if (req.query.endDate) {
        filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.endDate) };
      }

      const activities = await ActivityLog.find(filter)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(100);

      const stats = await ActivityService.getActivityStats(filter);

      res.status(200).json({
        resource,
        activities,
        stats,
        totalActivities: activities.length,
        systemGenerated: true
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Export system activity logs
  async exportSystemLogs(req, res) {
    try {
      const filter = { ip: 'SYSTEM' };
      if (req.query.action) filter.action = req.query.action;
      if (req.query.resource) filter.resource = req.query.resource;
      if (req.query.startDate) {
        filter.createdAt = { $gte: new Date(req.query.startDate) };
      }
      if (req.query.endDate) {
        filter.createdAt = { ...filter.createdAt, $lte: new Date(req.query.endDate) };
      }

      const logs = await ActivityLog.find(filter)
        .populate('user', 'name email')
        .sort({ createdAt: -1 });

      // Convert to CSV format
      const csvData = logs.map(log => ({
        Date: log.createdAt.toISOString(),
        System: 'SYSTEM',
        Action: log.action,
        Resource: log.resource || '',
        ResourceID: log.resourceId || '',
        Details: JSON.stringify(log.details || {}),
        IP: log.ip || 'SYSTEM'
      }));

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=system-activity-logs.csv');
      
      // Convert to CSV string
      const csvString = [
        Object.keys(csvData[0] || {}).join(','),
        ...csvData.map(row => Object.values(row).map(val => `"${val}"`).join(','))
      ].join('\n');

      res.send(csvString);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get system health and activity status
  async getSystemHealth(req, res) {
    try {
      const now = new Date();
      const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
      const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      // Get recent system activities
      const recentActivities = await ActivityLog.countDocuments({
        ip: 'SYSTEM',
        createdAt: { $gte: oneHourAgo }
      });

      // Get daily system activities
      const dailyActivities = await ActivityLog.countDocuments({
        ip: 'SYSTEM',
        createdAt: { $gte: oneDayAgo }
      });

      // Get system activity by type
      const activityTypes = await ActivityLog.aggregate([
        { $match: { ip: 'SYSTEM', createdAt: { $gte: oneDayAgo } } },
        {
          $group: {
            _id: '$action',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } }
      ]);

      // Check if cron jobs are running (by looking for recent system activities)
      const cronJobStatus = {
        leaveMonitoring: await ActivityLog.exists({
          ip: 'SYSTEM',
          action: { $in: ['MONITOR_PENDING_LEAVES', 'LEAVE_STARTED'] },
          createdAt: { $gte: oneHourAgo }
        }),
        payrollProcessing: await ActivityLog.exists({
          ip: 'SYSTEM',
          action: 'PAYROLL_PROCESSING',
          createdAt: { $gte: oneDayAgo }
        }),
        performanceReviews: await ActivityLog.exists({
          ip: 'SYSTEM',
          action: 'OVERDUE_PERFORMANCE_REVIEWS',
          createdAt: { $gte: oneDayAgo }
        }),
        trainingCourses: await ActivityLog.exists({
          ip: 'SYSTEM',
          action: 'UPCOMING_TRAINING_COURSES',
          createdAt: { $gte: oneDayAgo }
        }),
        employeeStats: await ActivityLog.exists({
          ip: 'SYSTEM',
          action: 'EMPLOYEE_STATISTICS',
          createdAt: { $gte: oneDayAgo }
        })
      };

      res.status(200).json({
        systemHealth: {
          status: 'healthy',
          lastUpdated: now.toISOString(),
          recentActivities,
          dailyActivities,
          activityTypes,
          cronJobStatus
        }
      });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  }
}; 