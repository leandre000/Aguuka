const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'TrainingCourse', required: true },
  progress: { type: Number, min: 0, max: 100, default: 0 },
  completed: { type: Boolean, default: false },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
});

module.exports = mongoose.model('Enrollment', EnrollmentSchema); 