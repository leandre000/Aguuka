const ActivityLog = require('../models/ActivityLog');
const { info } = require('../utils/logger');

class ActivityService {
  // Log user activity
  static async logUserActivity(userId, action, resource, resourceId, details, ip) {
    try {
      const log = new ActivityLog({
        user: userId,
        action,
        resource,
        resourceId,
        details,
        ip: ip || 'SYSTEM'
      });
      await log.save();
      info(`User activity logged: ${action} - ${resource} by user ${userId}`);
      return log;
    } catch (error) {
      info(`Failed to log user activity: ${error.message}`);
      throw error;
    }
  }

  // Log system activity (for automated processes)
  static async logSystemActivity(action, resource, resourceId, details) {
    try {
      const systemUserId = process.env.SYSTEM_USER_ID || '000000000000000000000000';
      const log = new ActivityLog({
        user: systemUserId,
        action,
        resource,
        resourceId,
        details,
        ip: 'SYSTEM'
      });
      await log.save();
      info(`System activity logged: ${action} - ${resource}`);
      return log;
    } catch (error) {
      info(`Failed to log system activity: ${error.message}`);
      throw error;
    }
  }

  // Log employee-related activities
  static async logEmployeeActivity(userId, action, employeeId, details, ip) {
    return this.logUserActivity(userId, action, 'Employee', employeeId, details, ip);
  }

  // Log leave-related activities
  static async logLeaveActivity(userId, action, leaveId, details, ip) {
    return this.logUserActivity(userId, action, 'Leave', leaveId, details, ip);
  }

  // Log payroll-related activities
  static async logPayrollActivity(userId, action, payrollId, details, ip) {
    return this.logUserActivity(userId, action, 'Payroll', payrollId, details, ip);
  }

  // Log performance review activities
  static async logPerformanceReviewActivity(userId, action, reviewId, details, ip) {
    return this.logUserActivity(userId, action, 'PerformanceReview', reviewId, details, ip);
  }

  // Log training activities
  static async logTrainingActivity(userId, action, trainingId, details, ip) {
    return this.logUserActivity(userId, action, 'TrainingCourse', trainingId, details, ip);
  }

  // Log authentication activities
  static async logAuthActivity(userId, action, details, ip) {
    return this.logUserActivity(userId, action, 'Auth', null, details, ip);
  }

  // Log bulk activities (for batch operations)
  static async logBulkActivity(userId, action, resource, resourceIds, details, ip) {
    try {
      const logs = [];
      for (const resourceId of resourceIds) {
        const log = new ActivityLog({
          user: userId,
          action,
          resource,
          resourceId,
          details,
          ip: ip || 'SYSTEM'
        });
        logs.push(log);
      }
      await ActivityLog.insertMany(logs);
      info(`Bulk activity logged: ${action} - ${resource} for ${resourceIds.length} items`);
      return logs;
    } catch (error) {
      info(`Failed to log bulk activity: ${error.message}`);
      throw error;
    }
  }

  // Get activity statistics
  static async getActivityStats(filters = {}) {
    try {
      const stats = await ActivityLog.aggregate([
        { $match: filters },
        {
          $group: {
            _id: {
              action: '$action',
              resource: '$resource'
            },
            count: { $sum: 1 },
            lastActivity: { $max: '$createdAt' }
          }
        },
        { $sort: { count: -1 } }
      ]);
      return stats;
    } catch (error) {
      info(`Failed to get activity stats: ${error.message}`);
      throw error;
    }
  }

  // Get recent activities
  static async getRecentActivities(limit = 50, filters = {}) {
    try {
      const activities = await ActivityLog.find(filters)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(limit);
      return activities;
    } catch (error) {
      info(`Failed to get recent activities: ${error.message}`);
      throw error;
    }
  }
}

module.exports = ActivityService; 