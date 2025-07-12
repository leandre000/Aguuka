const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  enrollment: { type: mongoose.Schema.Types.ObjectId, ref: 'Enrollment', required: true },
  module: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date },
});

module.exports = mongoose.model('Progress', ProgressSchema); 