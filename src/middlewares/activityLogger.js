const ActivityLog = require('../models/ActivityLog');

function activityLogger(action, resource) {
  return async (req, res, next) => {
    try {
      await ActivityLog.create({
        user: req.user ? req.user._id : null,
        action,
        resource,
        resourceId: req.params.id || null,
        details: req.body,
        ip: req.ip,
      });
    } catch (err) {
      // Optionally log error
    }
    next();
  };
}

module.exports = activityLogger; 