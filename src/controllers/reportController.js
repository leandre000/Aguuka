const { success, error } = require('../utils/response');
const { exportPDF, exportExcel } = require('../utils/reportExport');
const Application = require('../models/Application');
const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');

module.exports = {
  async hiring(req, res) {
    try {
      const totalApplications = await Application.countDocuments();
      const shortlisted = await Application.countDocuments({ status: 'Under Review' });
      const interviewsScheduled = await Application.countDocuments({ status: 'Interview Scheduled' });
      const offersMade = await Application.countDocuments({ status: 'Offer Extended' });
      return success(res, { totalApplications, shortlisted, interviewsScheduled, offersMade }, 'Hiring report');
    } catch (err) {
      return error(res, 'Error generating hiring report', 500, err);
    }
  },
  async turnover(req, res) {
    try {
      // For demo: turnover = employees with status 'inactive' or 'terminated' / total employees
      const totalEmployees = await Employee.countDocuments();
     
      const totalLeft = await Employee.countDocuments({ status: { $in: ['inactive', 'terminated'] } });
      const turnoverRate = totalEmployees > 0 ? totalLeft / totalEmployees : 0;
      return success(res, { turnoverRate, totalLeft, totalEmployees }, 'Turnover report');
    } catch (err) {
      return error(res, 'Error generating turnover report', 500, err);
    }
  },
  async payrollSummary(req, res) {
    try {
      const payrolls = await Payroll.find();
      const totalPayroll = payrolls.reduce((sum, p) => sum + (p.netPay || 0), 0);
      const employeesPaid = new Set(payrolls.map(p => String(p.employee))).size;
      const avgCompensation = employeesPaid > 0 ? totalPayroll / employeesPaid : 0;
      return success(res, { totalPayroll, avgCompensation, employeesPaid }, 'Payroll summary report');
    } catch (err) {
      return error(res, 'Error generating payroll summary', 500, err);
    }
  },
  async diversity(req, res) {
    try {
      // Gender breakdown
      const male = await Employee.countDocuments({ gender: 'Male' });
      const female = await Employee.countDocuments({ gender: 'Female' });
      const other = await Employee.countDocuments({ gender: 'Other' });
      return success(res, { gender: { male, female, other } }, 'Diversity report');
    } catch (err) {
      return error(res, 'Error generating diversity report', 500, err);
    }
  },
  async custom(req, res) {
    // For demo, just echo query params
    return success(res, { params: req.query }, 'Custom report');
  },
  async exportPDF(req, res) {
    try {
      const data = { report: 'Sample PDF Report', ...req.body };
      const buffer = await exportPDF(data, 'Sample Report');
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=report.pdf');
      return res.send(buffer);
    } catch (err) {
      return error(res, 'Error exporting PDF', 500, err);
    }
  },
  async exportExcel(req, res) {
    try {
      const data = Array.isArray(req.body) ? req.body : [req.body];
      const buffer = await exportExcel(data, 'Sample Report');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=report.xlsx');
      return res.send(buffer);
    } catch (err) {
      return error(res, 'Error exporting Excel', 500, err);
    }
  },
}; 