const cron = require('node-cron');
const Employee = require('../models/Employee');
const ActivityLog = require('../models/ActivityLog');
const Leave = require('../models/Leave');
const Payroll = require('../models/Payroll');
const PerformanceReview = require('../models/PerformanceReview');
const TrainingCourse = require('../models/TrainingCourse');
const Message = require('../models/Message');
const User = require('../models/User'); // For finding HR users
const { info } = require('./logger');

// System user ID for automated activities (you may need to create this user)
const SYSTEM_USER_ID = process.env.SYSTEM_USER_ID || '000000000000000000000000';

async function sendExpiryNotification(employee, doc) {
  // Find all HR users
  const hrUsers = await User.find({ role: 'hr' });
  const hrIds = hrUsers.map(u => u._id);

  // Optionally, notify the employee as well
  const employeeUserId = employee.user;

  // Message content
  const content = `Document (${doc.type}) for employee ${employee._id} is expiring on ${doc.expiryDate}.`;

  // Send to HR and employee
  const recipients = [...hrIds, employeeUserId];

  // System user as sender (replace with your system user ID)
  const SYSTEM_USER_ID = process.env.SYSTEM_USER_ID || '000000000000000000000000';

  await Message.create({
    sender: SYSTEM_USER_ID,
    recipients,
    content,
  });
}

function startDocumentExpiryJob() {
  cron.schedule('0 7 * * *', async () => { // Every day at 7am
    const soon = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
    const employees = await Employee.find({ 'documents.expiryDate': { $lte: soon, $gte: new Date() } });
    employees.forEach(emp => {
      emp.documents.forEach(doc => {
        if (doc.expiryDate && doc.expiryDate <= soon && doc.expiryDate >= new Date()) {
          info(`Document for employee ${emp._id} expiring soon: ${doc.fileUrl}`);
          sendExpiryNotification(emp, doc);
        }
      });
    });
  });
}

// Automated activity logging functions
async function logSystemActivity(action, resource, resourceId, details) {
  try {
    const log = new ActivityLog({
      user: SYSTEM_USER_ID,
      action,
      resource,
      resourceId,
      details,
      ip: 'SYSTEM'
    });
    await log.save();
    info(`System activity logged: ${action} - ${resource}`);
  } catch (error) {
    info(`Failed to log system activity: ${error.message}`);
  }
}

// Monitor leave requests and approvals
function startLeaveMonitoringJob() {
  cron.schedule('0 */6 * * *', async () => { // Every 6 hours
    try {
      // Log pending leave requests
      const pendingLeaves = await Leave.find({ status: 'pending' });
      if (pendingLeaves.length > 0) {
        await logSystemActivity(
          'MONITOR_PENDING_LEAVES',
          'Leave',
          null,
          { count: pendingLeaves.length, leaves: pendingLeaves.map(l => l._id) }
        );
      }

      // Log approved leaves starting today
      const today = new Date();
      const startingLeaves = await Leave.find({
        status: 'approved',
        startDate: { $lte: today, $gte: new Date(today.getTime() - 24 * 60 * 60 * 1000) }
      });
      
      if (startingLeaves.length > 0) {
        await logSystemActivity(
          'LEAVE_STARTED',
          'Leave',
          null,
          { count: startingLeaves.length, leaves: startingLeaves.map(l => l._id) }
        );
      }
    } catch (error) {
      info(`Leave monitoring error: ${error.message}`);
    }
  });
}

// Monitor payroll processing
function startPayrollMonitoringJob() {
  cron.schedule('0 8 1,15 * *', async () => { // 1st and 15th of every month at 8am
    try {
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      
      const payrolls = await Payroll.find({
        month: currentMonth,
        year: currentYear
      });
      
      await logSystemActivity(
        'PAYROLL_PROCESSING',
        'Payroll',
        null,
        { 
          month: currentMonth, 
          year: currentYear, 
          count: payrolls.length,
          totalAmount: payrolls.reduce((sum, p) => sum + (p.totalAmount || 0), 0)
        }
      );
    } catch (error) {
      info(`Payroll monitoring error: ${error.message}`);
    }
  });
}

// Monitor performance reviews
function startPerformanceReviewMonitoringJob() {
  cron.schedule('0 9 * * 1', async () => { // Every Monday at 9am
    try {
      const overdueReviews = await PerformanceReview.find({
        dueDate: { $lt: new Date() },
        status: { $in: ['pending', 'in_progress'] }
      });
      
      if (overdueReviews.length > 0) {
        await logSystemActivity(
          'OVERDUE_PERFORMANCE_REVIEWS',
          'PerformanceReview',
          null,
          { count: overdueReviews.length, reviews: overdueReviews.map(r => r._id) }
        );
      }
    } catch (error) {
      info(`Performance review monitoring error: ${error.message}`);
    }
  });
}

// Monitor training courses
function startTrainingMonitoringJob() {
  cron.schedule('0 10 * * *', async () => { // Every day at 10am
    try {
      const upcomingCourses = await TrainingCourse.find({
        startDate: { 
          $gte: new Date(), 
          $lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) 
        }
      });
      
      if (upcomingCourses.length > 0) {
        await logSystemActivity(
          'UPCOMING_TRAINING_COURSES',
          'TrainingCourse',
          null,
          { count: upcomingCourses.length, courses: upcomingCourses.map(c => c._id) }
        );
      }
    } catch (error) {
      info(`Training monitoring error: ${error.message}`);
    }
  });
}

// Monitor employee statistics
function startEmployeeStatsJob() {
  cron.schedule('0 6 * * 1', async () => { // Every Monday at 6am
    try {
      const totalEmployees = await Employee.countDocuments();
      const activeEmployees = await Employee.countDocuments({ status: 'active' });
      const newEmployeesThisMonth = await Employee.countDocuments({
        hireDate: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
      });
      
      await logSystemActivity(
        'EMPLOYEE_STATISTICS',
        'Employee',
        null,
        {
          totalEmployees,
          activeEmployees,
          newEmployeesThisMonth,
          month: new Date().getMonth(),
          year: new Date().getFullYear()
        }
      );
    } catch (error) {
      info(`Employee stats error: ${error.message}`);
    }
  });
}

// Start all cron jobs
function startAllCronJobs() {
  startDocumentExpiryJob();
  startLeaveMonitoringJob();
  startPayrollMonitoringJob();
  startPerformanceReviewMonitoringJob();
  startTrainingMonitoringJob();
  startEmployeeStatsJob();
  info('All cron jobs started successfully');
}

module.exports = { 
  startDocumentExpiryJob,
  startLeaveMonitoringJob,
  startPayrollMonitoringJob,
  startPerformanceReviewMonitoringJob,
  startTrainingMonitoringJob,
  startEmployeeStatsJob,
  startAllCronJobs,
  logSystemActivity
}; 