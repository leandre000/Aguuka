const mongoose = require('mongoose');

const ThreadSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Thread', ThreadSchema); 