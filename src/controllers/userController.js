const User = require('../models/User');
const { userSchema } = require('../utils/validators');
const { success, error } = require('../utils/response');

module.exports = {
  async list(req, res) {
    try {
      const users = await User.find().select('-password');
      return success(res, users, 'List of users');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async get(req, res) {
    try {
      if (req.user.role !== 'admin' && req.user._id !== req.params.id) {
        return error(res, 'Forbidden: insufficient permissions', 403);
      }
      const user = await User.findById(req.params.id).select('-password');
      if (!user) return error(res, 'User not found', 404);
      return success(res, user, 'User found');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async update(req, res) {
    try {
      const { error: validationError } = userSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
      if (!user) return error(res, 'User not found', 404);
      return success(res, user, 'User updated');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async delete(req, res) {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      if (!user) return error(res, 'User not found', 404);
      return success(res, null, 'User deleted');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  // GDPR: Export user data
  async exportData(req, res) {
    try {
      const user = await User.findById(req.user._id).select('-password');
      if (!user) return error(res, 'User not found', 404);
      // Add more related data as needed (e.g., Employee, Payroll, etc.)
      return success(res, user, 'User data export');
    } catch (err) {
      return error(res, 'Error exporting data', 500, err);
    }
  },
  // GDPR: Anonymize user data
  async anonymize(req, res) {
    try {
      const user = await User.findById(req.user._id);
      if (!user) return error(res, 'User not found', 404);
      user.Names = 'Anonymized';
      user.Email = `anon_${user._id}@example.com`;
      user.department = '';
      await user.save();
      return success(res, null, 'User data anonymized');
    } catch (err) {
      return error(res, 'Error anonymizing data', 500, err);
    }
  },
  // GDPR: Delete user account and related data
  async deleteAccount(req, res) {
    try {
      const user = await User.findByIdAndDelete(req.user._id);
      if (!user) return error(res, 'User not found', 404);
      // TODO: Delete or anonymize related data (Employee, Payroll, etc.)
      return success(res, null, 'User account deleted');
    } catch (err) {
      return error(res, 'Error deleting account', 500, err);
    }
  },
}; 