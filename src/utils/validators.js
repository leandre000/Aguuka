const Joi = require('joi');

const userSchema = Joi.object({
  Names: Joi.string().min(3).max(50).required(),
  Email: Joi.string().email().required(),
  password: Joi.string().min(6).max(1024).required(),
  role: Joi.string().valid('admin', 'manager', 'employee', 'hr', 'recruiter', 'trainer', 'auditor').default('employee'),
  department: Joi.string().required(),
});

const payrollSchema = Joi.object({
  employee: Joi.string().required(),
  baseSalary: Joi.number().required(),
  bonus: Joi.number().optional(),
  overtime: Joi.number().optional(),
  deductions: Joi.number().optional(),
  tax: Joi.number().optional(),
  netPay: Joi.number().required(),
  period: Joi.string().required(),
  status: Joi.string().valid('Pending', 'Processed', 'Paid', 'Cancelled').default('Pending'),
});

const leaveSchema = Joi.object({
  type: Joi.string().required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  reason: Joi.string().optional(),
});

module.exports = { userSchema, payrollSchema, leaveSchema }; 