const mongoose = require('mongoose');
const Joi = require('joi');

const payrollSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
        required: true
    },
    baseSalary: { type: Number, required: true },
    bonus: { type: Number },
    overtime: { type: Number },
    deductions: { type: Number },
    tax: { type: Number },
    netPay: { type: Number, required: true },
    iremboBillId: { type: String },
    period: String,
    status: {
        type: String,
        enum: ['Pending', 'Processed', 'Paid', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Payroll', payrollSchema);