const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const { payrollSchema } = require('../utils/validators');
const { registerBill } = require('../services/iremboPayService');
const { success, error } = require('../utils/response');

module.exports = {
  async list(req, res) {
    try {
      const payrolls = await Payroll.find().populate('employee');
      return success(res, payrolls, 'List of payroll records');
    } catch (err) {
      return error(res, 'Error fetching payroll records', 500, err);
    }
  },
  async get(req, res) {
    try {
      const payroll = await Payroll.findById(req.params.id).populate('employee');
      if (!payroll) return error(res, 'Payroll record not found', 404);
      return success(res, payroll, 'Payroll found');
    } catch (err) {
      return error(res, 'Error fetching payroll record', 500, err);
    }
  },
  async create(req, res) {
    try {
      const { error: validationError } = payrollSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const payroll = new Payroll(req.body);
      await payroll.save();
      return success(res, payroll, 'Payroll created', 201);
    } catch (err) {
      return error(res, 'Error creating payroll record', 500, err);
    }
  },
  async update(req, res) {
    try {
      const { error: validationError } = payrollSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!payroll) return error(res, 'Payroll record not found', 404);
      return success(res, payroll, 'Payroll updated');
    } catch (err) {
      return error(res, 'Error updating payroll record', 500, err);
    }
  },
  async delete(req, res) {
    try {
      const payroll = await Payroll.findByIdAndDelete(req.params.id);
      if (!payroll) return error(res, 'Payroll record not found', 404);
      return success(res, null, 'Payroll deleted');
    } catch (err) {
      return error(res, 'Error deleting payroll record', 500, err);
    }
  },
  async disburse(req, res) {
    try {
      const payroll = await Payroll.findById(req.params.id).populate('employee');
      if (!payroll) return error(res, 'Payroll not found', 404);
      if (payroll.iremboBillId) return error(res, 'Disbursement already initiated for this payroll.', 400);
      const employee = await Employee.findById(payroll.employee);
      if (!employee) return error(res, 'Employee not found', 404);
      const iremboResponse = await registerBill({
        employee,
        amount: payroll.netPay,
        payrollId: payroll._id.toString(),
      });
      payroll.iremboBillId = iremboResponse.billId || iremboResponse.id;
      payroll.status = 'Pending';
      await payroll.save();
      return success(res, iremboResponse, 'Disbursement initiated');
    } catch (err) {
      return error(res, 'Error initiating disbursement', 500, err.message || err);
    }
  },
  async webhook(req, res) {
    try {
      const { billId, status } = req.body;
      const payroll = await Payroll.findOne({ iremboBillId: billId });
      if (!payroll) return error(res, 'Payroll not found for this billId', 404);
      payroll.status = status;
      await payroll.save();
      return success(res, null, 'Webhook received');
    } catch (err) {
      return error(res, 'Error handling webhook', 500, err);
    }
  },
  async payslip(req, res) {
    try {
      if (req.user.role !== 'admin' && req.user.role !== 'manager' && req.user._id !== req.params.userId) {
        return error(res, 'Forbidden: insufficient permissions', 403);
      }
      const employee = await Employee.findOne({ user: req.params.userId });
      if (!employee) return error(res, 'Employee not found', 404);
      const payrolls = await Payroll.find({ employee: employee._id });
      return success(res, payrolls, 'Payslip(s) found');
    } catch (err) {
      return error(res, 'Error fetching payslip', 500, err);
    }
  },
  async simulate(req, res) {
    try {
      const { baseSalary = 0, bonus = 0, overtime = 0, deductions = 0, tax = 0 } = req.query;
      const netPay = Number(baseSalary) + Number(bonus) + Number(overtime) - Number(deductions) - Number(tax);
      return success(res, { netPay }, 'Simulated net pay');
    } catch (err) {
      return error(res, 'Error simulating pay', 500, err);
    }
  },
}; 