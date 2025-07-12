const mongoose = require('mongoose');

const SuccessionPlanSchema = new mongoose.Schema({
  keyRole: { type: String, required: true },
  candidates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Employee' }],
  notes: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('SuccessionPlan', SuccessionPlanSchema); 