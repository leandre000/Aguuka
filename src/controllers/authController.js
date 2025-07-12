const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { userSchema } = require('../utils/validators');
const { success, error } = require('../utils/response');

module.exports = {
  async register(req, res) {
    try {
      const { error: validationError } = userSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const { Names, Email, password, role, department } = req.body;
      let user = await User.findOne({ Email });
      if (user) return error(res, 'User already exists', 400);
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user = new User({ Names, Email, password: hashedPassword, role, department });
      await user.save();
      return success(res, { _id: user._id, Names, Email, role, department }, 'User registered successfully', 201);
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async login(req, res) {
    try {
      const { Email, password } = req.body;
      if (!Email || !password) return error(res, 'Email and password are required', 400);
      const user = await User.findOne({ Email });
      if (!user) return error(res, 'Invalid email or password', 400);
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return error(res, 'Invalid email or password', 400);
      const token = jwt.sign({ _id: user._id, role: user.role, Names: user.Names, Email: user.Email }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return success(res, { token, user: { _id: user._id, Names: user.Names, Email: user.Email, role: user.role, department: user.department } }, 'Login successful');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async profile(req, res) {
    try {
      const user = await User.findById(req.user._id).select('-password');
      if (!user) return error(res, 'User not found', 404);
      return success(res, user, 'User profile');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
  async changePassword(req, res) {
    try {
      const { oldPassword, newPassword } = req.body;
      if (!oldPassword || !newPassword) return error(res, 'Old and new password are required', 400);
      const user = await User.findById(req.user._id);
      if (!user) return error(res, 'User not found', 404);
      const validPassword = await bcrypt.compare(oldPassword, user.password);
      if (!validPassword) return error(res, 'Old password is incorrect', 400);
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
      await user.save();
      return success(res, null, 'Password updated successfully');
    } catch (err) {
      return error(res, 'Server error', 500, err);
    }
  },
}; 