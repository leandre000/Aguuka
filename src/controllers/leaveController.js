const Leave = require('../models/Leave');
const { leaveSchema } = require('../utils/validators');
const { success, error } = require('../utils/response');

module.exports = {
  async request(req, res) {
    try {
      const { error: validationError } = leaveSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const leave = new Leave({
        employee: req.user._id,
        ...req.body,
      });
      await leave.save();
      return success(res, leave, 'Leave request submitted', 201);
    } catch (err) {
      return error(res, 'Error submitting leave request', 500, err);
    }
  },
  async list(req, res) {
    try {
      const leaves = await Leave.find().populate('employee', 'Names Email');
      return success(res, leaves, 'List of leave requests');
    } catch (err) {
      return error(res, 'Error fetching leave requests', 500, err);
    }
  },
  async myRequests(req, res) {
    try {
      const leaves = await Leave.find({ employee: req.user._id });
      return success(res, leaves, 'Your leave requests');
    } catch (err) {
      return error(res, 'Error fetching your leave requests', 500, err);
    }
  },
  async approve(req, res) {
    try {
      const leave = await Leave.findById(req.params.id);
      if (!leave) return error(res, 'Leave request not found', 404);
      leave.status = 'Approved';
      leave.reviewedBy = req.user._id;
      leave.reviewedAt = new Date();
      await leave.save();
      return success(res, leave, 'Leave approved');
    } catch (err) {
      return error(res, 'Error approving leave', 500, err);
    }
  },
  async reject(req, res) {
    try {
      const leave = await Leave.findById(req.params.id);
      if (!leave) return error(res, 'Leave request not found', 404);
      leave.status = 'Rejected';
      leave.reviewedBy = req.user._id;
      leave.reviewedAt = new Date();
      await leave.save();
      return success(res, leave, 'Leave rejected');
    } catch (err) {
      return error(res, 'Error rejecting leave', 500, err);
    }
  },
}; 